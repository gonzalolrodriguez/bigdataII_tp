/*
   app.js - NVIDIA RTX Spark N1X Landing Page & Dashboard
   Lógica interactiva de benchmarks, simulación de analíticas en vivo y efectos visuales.
*/

document.addEventListener('DOMContentLoaded', () => {
    
    // --- ESTADO GENERAL DE LA CAMPAÑA DE MARKETING ---
    const campaignState = {
        visitas: 2500,
        leads: 92,
        preorders: 3,
        totalSpend: 750.00, // Inversión en Ads (Meta + Google)
        trafficSources: {
            meta: 38,
            seo: 34,
            display: 12,
            email: 8
        },
        avgLaptopPrice: 3070, // Precio promedio de laptops de socios ($2900 - $3350)
        clicksRecorded: 0,
        maxScrollPercent: 0,
        hotjarActive: false
    };

    // --- LIQUID GLASS CANVAS BACKGROUND ---
    const canvas = document.getElementById('liquid-glass-canvas');
    const ctx = canvas.getContext('2d');
    
    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;
    
    window.addEventListener('resize', () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    });

    // Círculos orgánicos flotantes (metaballs simulados)
    const blobs = [
        { x: width * 0.2, y: height * 0.3, vx: 0.4, vy: 0.3, radius: 280, color: 'rgba(118, 185, 0, 0.15)' }, // NVIDIA Green
        { x: width * 0.7, y: height * 0.6, vx: -0.3, vy: -0.4, radius: 320, color: 'rgba(59, 130, 246, 0.1)' },  // Acc Blue
        { x: width * 0.5, y: height * 0.2, vx: 0.2, vy: -0.3, radius: 250, color: 'rgba(147, 51, 234, 0.08)' }, // Acc Purple
        { x: width * 0.8, y: height * 0.1, vx: -0.4, vy: 0.2, radius: 200, color: 'rgba(249, 115, 22, 0.08)' }  // Acc Orange
    ];

    function animateLiquidGlass() {
        ctx.clearRect(0, 0, width, height);
        
        // Dibujar el fondo base
        ctx.fillStyle = '#06080a';
        ctx.fillRect(0, 0, width, height);
        
        // Dibujar y mover blobs
        blobs.forEach(blob => {
            // Mover blob
            blob.x += blob.vx;
            blob.y += blob.vy;
            
            // Rebotar en bordes
            if (blob.x - blob.radius < 0 || blob.x + blob.radius > width) blob.vx *= -1;
            if (blob.y - blob.radius < 0 || blob.y + blob.radius > height) blob.vy *= -1;
            
            // Crear gradiente radial para efecto de cristal líquido difuminado
            const gradient = ctx.createRadialGradient(blob.x, blob.y, 0, blob.x, blob.y, blob.radius);
            gradient.addColorStop(0, blob.color);
            gradient.addColorStop(1, 'rgba(6, 8, 10, 0)');
            
            ctx.beginPath();
            ctx.arc(blob.x, blob.y, blob.radius, 0, Math.PI * 2);
            ctx.fillStyle = gradient;
            ctx.fill();
        });
        
        requestAnimationFrame(animateLiquidGlass);
    }
    animateLiquidGlass();

    // --- ANIMACIÓN DE NODOS DE INTELIGENCIA ARTIFICIAL (BENTO GRID VISUAL) ---
    const aiNodesContainer = document.getElementById('ai-nodes');
    const nodeCount = 18;
    const dots = [];
    
    if (aiNodesContainer) {
        const containerWidth = 240;
        const containerHeight = 160;
        
        // Crear nodos
        for (let i = 0; i < nodeCount; i++) {
            const dot = document.createElement('div');
            dot.className = 'ai-node-dot';
            const x = Math.random() * containerWidth;
            const y = Math.random() * containerHeight;
            
            dot.style.left = `${x}px`;
            dot.style.top = `${y}px`;
            aiNodesContainer.appendChild(dot);
            
            dots.push({
                element: dot,
                x: x,
                y: y,
                vx: (Math.random() - 0.5) * 0.8,
                vy: (Math.random() - 0.5) * 0.8
            });
        }
        
        // Animación de los nodos
        function animateAINodes() {
            dots.forEach(dot => {
                dot.x += dot.vx;
                dot.y += dot.vy;
                
                if (dot.x < 0 || dot.x > containerWidth) dot.vx *= -1;
                if (dot.y < 0 || dot.y > containerHeight) dot.vy *= -1;
                
                dot.element.style.left = `${dot.x}px`;
                dot.element.style.top = `${dot.y}px`;
            });
            requestAnimationFrame(animateAINodes);
        }
        animateAINodes();
    }

    // --- BENCHMARKS INTERACTIVOS ---
    const benchmarkData = {
        ai: {
            title: "Inferencia de Modelos LLM Locales (Llama-3 70B)",
            desc: "La métrica de velocidad de generación indica la cantidad de tokens por segundo que procesa el chip de forma local y privada. Una velocidad superior a 30 tokens/seg garantiza una interacción en tiempo real y fluida sin latencia en la nube.",
            badge: "NVIDIA Spark N1X lidera por 148%",
            badgeClass: "green",
            results: [
                { name: "RTX Spark N1X (128GB LPDDR5X)", type: "spark-n1x", value: "104 t/s", width: "100%" },
                { name: "Apple M4 Max (128GB Unified)", type: "m4-max", value: "68 t/s", width: "65%" },
                { name: "Snapdragon X Elite (64GB)", type: "snapdragon", value: "42 t/s", width: "40%" }
            ]
        },
        video: {
            title: "Tiempo de Renderizado Video 12K RAW (DaVinci Resolve)",
            desc: "Esta prueba mide el tiempo en minutos necesario para renderizar y exportar un clip RAW de 10 minutos a resolución de cámara 12K nativa. Menos tiempo equivale a mayor productividad para los profesionales creativos.",
            badge: "NVIDIA Spark N1X renderiza 2.4x más rápido",
            badgeClass: "green",
            results: [
                { name: "RTX Spark N1X (GPU Blackwell)", type: "spark-n1x", value: "4.8 min", width: "100%" },
                { name: "Apple M4 Max (Media Engine)", type: "m4-max", value: "8.5 min", width: "56%" },
                { name: "Snapdragon X Elite (Adreno)", type: "snapdragon", value: "16.2 min", width: "30%" }
            ]
        },
        gaming: {
            title: "Rendimiento en Cyberpunk 2077 (1440p RT Ultra, DLSS/FSR)",
            desc: "Fotogramas por segundo (FPS) promedio con Trazado de Rayos completo activo y generación de cuadros encendida. Superar los 60 FPS estables se considera el estándar de fluidez para gaming de nivel competitivo.",
            badge: "NVIDIA Spark N1X supera los 100 FPS con RT",
            badgeClass: "green",
            results: [
                { name: "RTX Spark N1X (6144 CUDA Cores)", type: "spark-n1x", value: "112 FPS", width: "100%" },
                { name: "Apple M4 Max (GPU 40-Core)", type: "m4-max", value: "52 FPS", width: "46%" },
                { name: "Snapdragon X Elite (GPU integrada)", type: "snapdragon", value: "28 FPS", width: "25%" }
            ]
        }
    };

    const chartContainer = document.getElementById('benchmark-chart-container');
    const benchTitle = document.getElementById('benchmark-use-case-title');
    const benchDesc = document.getElementById('benchmark-use-case-desc');
    const benchBadgeContainer = document.querySelector('.specs-detail-tag');

    function loadBenchmark(category) {
        const data = benchmarkData[category];
        if (!data) return;

        // Cambiar textos descriptivos
        benchTitle.innerHTML = data.title;
        benchDesc.innerHTML = data.desc;
        benchBadgeContainer.innerHTML = `<span class="badge-tag green"><i class="fa-solid fa-circle-check"></i> ${data.badge}</span>`;

        // Generar filas del gráfico
        chartContainer.innerHTML = '';
        data.results.forEach(res => {
            const row = document.createElement('div');
            row.className = 'chart-row';
            row.innerHTML = `
                <div class="chart-row-meta">
                    <span>${res.name}</span>
                </div>
                <div class="chart-bar-container">
                    <div class="chart-bar-fill ${res.type}" style="width: 0%;">
                        <span class="chart-bar-val">${res.value}</span>
                    </div>
                </div>
            `;
            chartContainer.appendChild(row);
            
            // Forzar reflow y animar ancho
            setTimeout(() => {
                row.querySelector('.chart-bar-fill').style.width = res.width;
            }, 50);
        });
    }

    // Eventos de botones de benchmark
    const tabs = document.querySelectorAll('.benchmark-tab');
    tabs.forEach(tab => {
        tab.addEventListener('click', (e) => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            const cat = tab.getAttribute('data-benchmark');
            loadBenchmark(cat);
        });
    });

    // Cargar inicial (AI)
    loadBenchmark('ai');

    // --- CONTROL DEL DASHBOARD DE MARKETING (DRAWER FLOTANTE) ---
    const dashboard = document.getElementById('marketing-dashboard');
    const minimizedBtn = document.getElementById('minimized-dashboard-launcher');
    const toggleBtn = document.getElementById('toggle-dashboard-btn');
    const closeBtn = document.getElementById('close-dashboard-btn');
    const openFooterBtn = document.getElementById('open-dashboard-footer');

    function openDashboard() {
        dashboard.classList.remove('hidden');
        minimizedBtn.classList.add('hidden');
    }

    function closeDashboard() {
        dashboard.classList.add('hidden');
        minimizedBtn.classList.remove('hidden');
    }

    minimizedBtn.addEventListener('click', openDashboard);
    toggleBtn.addEventListener('click', openDashboard);
    closeBtn.addEventListener('click', closeDashboard);
    if (openFooterBtn) {
        openFooterBtn.addEventListener('click', (e) => {
            e.preventDefault();
            openDashboard();
        });
    }

    // Tabs dentro del Dashboard
    const dashTabBtns = document.querySelectorAll('.dash-tab-btn');
    const dashTabContents = document.querySelectorAll('.dash-tab-content');

    dashTabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            dashTabBtns.forEach(b => b.classList.remove('active'));
            dashTabContents.forEach(c => c.classList.remove('active'));
            
            btn.classList.add('active');
            const tabId = btn.getAttribute('data-tab');
            document.getElementById(tabId).classList.add('active');
        });
    });

    // Toggles de CJM (Customer Journey Map) Carlos vs Elena
    const btnCarlos = document.getElementById('btn-persona-carlos');
    const btnElena = document.getElementById('btn-persona-elena');
    const contentCarlos = document.getElementById('cjm-carlos-content');
    const contentElena = document.getElementById('cjm-elena-content');

    btnCarlos.addEventListener('click', () => {
        btnCarlos.classList.add('active');
        btnElena.classList.remove('active');
        contentCarlos.classList.add('active');
        contentElena.classList.remove('active');
    });

    btnElena.addEventListener('click', () => {
        btnElena.classList.add('active');
        btnCarlos.classList.remove('active');
        contentElena.classList.add('active');
        contentCarlos.classList.remove('active');
    });

    // --- SIMULACIÓN Y ACTUALIZACIÓN EN VIVO DEL DASHBOARD ---
    
    function updateDashboardUI() {
        // Actualizar valores numéricos
        document.getElementById('kpi-leads').innerText = campaignState.leads;
        document.getElementById('kpi-preorders').innerText = campaignState.preorders;
        
        // Calcular CPL (= Inversión total / Leads)
        const cpl = campaignState.totalSpend / campaignState.leads;
        document.getElementById('kpi-cpl').innerHTML = `$${cpl.toFixed(2)} <span class="usd-sm">USD</span>`;

        // Calcular Conversión final en porcentaje (= preorders / leads * 100)
        // La meta es 4%
        const conversion = (campaignState.preorders / campaignState.leads) * 100;
        document.getElementById('kpi-conversion').innerText = `${conversion.toFixed(2)}%`;
        
        const conversionStatus = document.getElementById('kpi-conversion-status');
        if (conversion >= 4.0) {
            conversionStatus.innerText = "Objetivo Logrado";
            conversionStatus.className = "kpi-status-indicator green";
        } else {
            conversionStatus.innerText = "A optimizar";
            conversionStatus.className = "kpi-status-indicator orange";
        }

        // Calcular CPA (= Inversión total / Preorders)
        const cpa = campaignState.totalSpend / campaignState.preorders;
        document.getElementById('kpi-cpa').innerHTML = `$${cpa.toFixed(2)} <span class="usd-sm">USD</span>`;

        // Calcular Ingresos estimados por reservas y ROAS
        // ROAS = Ingreso estimado / Gasto en publicidad
        const totalRevenue = campaignState.preorders * campaignState.avgLaptopPrice;
        const roas = totalRevenue / campaignState.totalSpend;
        document.getElementById('kpi-roas').innerText = `${roas.toFixed(1)}x`;
        document.getElementById('kpi-roas-bar').style.width = `${Math.min(roas * 8, 100)}%`;
        document.querySelector('.kpi-card.col-span-2 .kpi-footer-text').innerText = `Ingreso estimado de reservas: $${totalRevenue.toLocaleString()} USD`;

        // Actualizar leads en la tabla de Google Analytics por canal
        document.getElementById('tbl-leads-meta').innerText = campaignState.trafficSources.meta;
        document.getElementById('tbl-leads-seo').innerText = campaignState.trafficSources.seo;
        document.getElementById('tbl-leads-display').innerText = campaignState.trafficSources.display;
        document.getElementById('tbl-leads-email').innerText = campaignState.trafficSources.email;

        // Actualizar Funnel Visual
        document.getElementById('funnel-val-mofu').innerText = `${campaignState.leads} leads`;
        const conversionTofuMofu = (campaignState.leads / campaignState.visitas) * 100;
        document.getElementById('funnel-pct-mofu').innerText = `${conversionTofuMofu.toFixed(2)}%`;
        
        document.getElementById('funnel-val-bofu').innerText = `${campaignState.preorders} pre-orders`;
        document.getElementById('funnel-pct-bofu').innerText = `${conversion.toFixed(2)}%`;

        // Actualizar globos de notificación
        document.getElementById('leads-notification-badge').innerText = campaignState.leads;
    }

    // Inicializar el Dashboard UI con los valores de partida
    updateDashboardUI();

    // --- REGISTRO DEL WEBINAR (INBOUND LEAD MAGNET - MOFU) ---
    const leadForm = document.getElementById('lead-webinar-form');
    const successMsg = document.getElementById('form-success');

    if (leadForm) {
        leadForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Obtener perfil para simular canal de atribución
            const profile = document.getElementById('form-profile').value;
            
            // Simular atribución por comportamiento / canal
            if (profile === 'creator') {
                campaignState.trafficSources.meta += 1;
            } else if (profile === 'developer') {
                campaignState.trafficSources.seo += 1;
            } else {
                campaignState.trafficSources.display += 1;
            }

            // Incrementar leads en el estado global
            campaignState.leads += 1;
            
            // Efecto de actualización en Dashboard
            updateDashboardUI();
            
            // Ocultar formulario y mostrar éxito
            leadForm.classList.add('hidden');
            successMsg.classList.remove('hidden');

            // Añadir animación parpadeante al launcher del dashboard para notificar al usuario
            minimizedBtn.classList.add('animate-pulse');
            setTimeout(() => { minimizedBtn.classList.remove('animate-pulse'); }, 2000);
        });
    }

    // --- PRE-ORDEN DE EQUIPOS SOCIOS (CONVERSIÓN - BOFU) ---
    const preorderBtns = document.querySelectorAll('.btn-preorder-action');
    const modal = document.getElementById('preorder-modal');
    const closeModalX = document.getElementById('close-modal-btn');
    const modalOkBtn = document.getElementById('modal-ok-btn');
    const modalTitle = document.getElementById('modal-partner-title');
    const receiptModel = document.getElementById('receipt-laptop-model');
    const receiptMem = document.getElementById('receipt-laptop-mem');
    const receiptPrice = document.getElementById('receipt-laptop-price');

    preorderBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const partner = btn.getAttribute('data-partner');
            const price = btn.getAttribute('data-price');
            
            // Personalizar modal
            modalTitle.innerText = `Pre-reserva de ${partner} Confirmada`;
            receiptPrice.innerText = `$${price} USD`;
            
            if (partner === 'ASUS') {
                receiptModel.innerText = "ASUS ROG Zephyrus G16 N1X";
                receiptMem.innerText = "128 GB Unified LPDDR5X";
            } else if (partner === 'Dell') {
                receiptModel.innerText = "Alienware x16 R3 N1X";
                receiptMem.innerText = "128 GB Unified LPDDR5X";
            } else if (partner === 'Lenovo') {
                receiptModel.innerText = "Lenovo Yoga Pro 9i N1X";
                receiptMem.innerText = "96 GB Unified LPDDR5X";
            } else {
                receiptModel.innerText = "HP Omen Transcend 16 N1X";
                receiptMem.innerText = "64 GB Unified LPDDR5X";
            }

            // Incrementar preorders
            campaignState.preorders += 1;
            
            // Actualizar dashboard
            updateDashboardUI();

            // Mostrar modal
            modal.classList.remove('hidden');

            // Notificación visual en launcher
            minimizedBtn.classList.add('animate-pulse');
            setTimeout(() => { minimizedBtn.classList.remove('animate-pulse'); }, 2000);
        });
    });

    // Cerrar modal
    function closeModal() {
        modal.classList.add('hidden');
    }
    
    if (closeModalX) closeModalX.addEventListener('click', closeModal);
    if (modalOkBtn) modalOkBtn.addEventListener('click', closeModal);
    
    // Cerrar modal si hacen click fuera de la caja
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });

    // --- SIMULADOR DE MAPA DE CALOR DE HOTJAR ---
    const heatmapCanvas = document.getElementById('hotjar-heatmap-canvas');
    const heatmapCtx = heatmapCanvas.getContext('2d');
    const toggleHeatmapBtn = document.getElementById('btn-toggle-heatmap');
    const clearHeatmapBtn = document.getElementById('btn-clear-heatmap');
    const triggerHotjarFooter = document.getElementById('trigger-hotjar-footer');
    
    let clicks = [];

    // Redimensionar canvas de Hotjar para que coincida con el viewport completo
    function resizeHeatmapCanvas() {
        heatmapCanvas.width = window.innerWidth;
        heatmapCanvas.height = window.innerHeight;
        drawHeatmap();
    }
    window.addEventListener('resize', resizeHeatmapCanvas);
    resizeHeatmapCanvas();

    function drawHeatmap() {
        heatmapCtx.clearRect(0, 0, heatmapCanvas.width, heatmapCanvas.height);
        
        if (!campaignState.hotjarActive) return;

        // Dibujar un gradiente radial semitransparente por cada click registrado
        clicks.forEach(click => {
            const radGrad = heatmapCtx.createRadialGradient(
                click.x, click.y, 2, 
                click.x, click.y, 35
            );
            radGrad.addColorStop(0, 'rgba(239, 68, 68, 1)');    // Rojo en el centro
            radGrad.addColorStop(0.2, 'rgba(249, 115, 22, 0.8)'); // Naranja
            radGrad.addColorStop(0.5, 'rgba(234, 179, 8, 0.5)');  // Amarillo
            radGrad.addColorStop(0.8, 'rgba(59, 130, 246, 0.2)');  // Azul exterior
            radGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
            
            heatmapCtx.beginPath();
            heatmapCtx.arc(click.x, click.y, 35, 0, Math.PI * 2);
            heatmapCtx.fillStyle = radGrad;
            heatmapCtx.fill();
        });
    }

    // Toggle para activar/desactivar Hotjar
    function toggleHeatmap() {
        campaignState.hotjarActive = !campaignState.hotjarActive;
        
        const indicator = document.getElementById('hotjar-indicator');
        
        if (campaignState.hotjarActive) {
            heatmapCanvas.style.display = 'block';
            indicator.classList.remove('hidden');
            toggleHeatmapBtn.innerHTML = '<i class="fa-solid fa-power-off"></i> Desactivar Mapa de Calor';
            toggleHeatmapBtn.classList.add('active');
            drawHeatmap();
        } else {
            heatmapCanvas.style.display = 'none';
            indicator.classList.add('hidden');
            toggleHeatmapBtn.innerHTML = '<i class="fa-solid fa-power-off"></i> Activar Mapa de Calor en la Web';
            toggleHeatmapBtn.classList.remove('active');
        }
    }

    toggleHeatmapBtn.addEventListener('click', toggleHeatmap);
    if (triggerHotjarFooter) {
        triggerHotjarFooter.addEventListener('click', (e) => {
            e.preventDefault();
            openDashboard();
            // Ir a la pestaña de Hotjar en el Dashboard
            document.getElementById('tab-btn-hotjar').click();
            // Activar heatmap
            if (!campaignState.hotjarActive) toggleHeatmap();
        });
    }

    // Limpiar clicks
    clearHeatmapBtn.addEventListener('click', () => {
        clicks = [];
        campaignState.clicksRecorded = 0;
        document.getElementById('hotjar-click-count').innerText = 0;
        document.getElementById('hotjar-hotspot-zone').innerText = "Ninguno aún";
        drawHeatmap();
    });

    // Capturar clicks en toda la pantalla para el mapa de calor
    document.addEventListener('click', (e) => {
        // Evitar registrar clicks que se hacen dentro del panel del dashboard o modales
        if (dashboard.contains(e.target) || minimizedBtn.contains(e.target)) return;
        
        // Almacenar click
        clicks.push({ x: e.clientX, y: e.clientY });
        campaignState.clicksRecorded++;
        
        document.getElementById('hotjar-click-count').innerText = campaignState.clicksRecorded;

        // Estimar "hotspot" en base a la sección del elemento clickeado
        let hotspotZone = "Página General";
        if (e.target.closest('#home')) hotspotZone = "Hero CTA / Sección Inicio";
        else if (e.target.closest('#features')) hotspotZone = "Bento Grid Specs";
        else if (e.target.closest('#benchmarks')) hotspotZone = "Benchmarks Toggles";
        else if (e.target.closest('#webinar')) hotspotZone = "Formulario Webinar (Inbound)";
        else if (e.target.closest('#preorder')) hotspotZone = "Pre-Reservas Laptop (BOFU)";
        
        document.getElementById('hotjar-hotspot-zone').innerText = hotspotZone;

        // Redibujar si está activo
        if (campaignState.hotjarActive) {
            drawHeatmap();
        }
    });

    // --- SEGUIMIENTO DE SCROLL Y MENÚ DE NAVEGACIÓN ACTIVO ---
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    const scrollProgress = document.getElementById('scroll-progress');

    window.addEventListener('scroll', () => {
        const currentScroll = window.scrollY;
        const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
        
        // Actualizar barra de progreso superior
        if (totalHeight > 0) {
            const scrollPct = (currentScroll / totalHeight) * 100;
            scrollProgress.style.width = `${scrollPct}%`;
            
            // Registrar scroll máximo para Hotjar
            if (scrollPct > campaignState.maxScrollPercent) {
                campaignState.maxScrollPercent = Math.round(scrollPct);
                document.getElementById('hotjar-scroll-pct').innerText = `${campaignState.maxScrollPercent}%`;
            }
        }

        // Resaltar sección activa en el menú
        let activeSectionId = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120; // Compensar navbar flotante
            const sectionHeight = section.offsetHeight;
            if (currentScroll >= sectionTop && currentScroll < sectionTop + sectionHeight) {
                activeSectionId = section.getAttribute('id');
            }
        });

        if (activeSectionId) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${activeSectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });

    // --- REVELAR ELEMENTOS AL HACER SCROLL (INTERSECTION OBSERVER) ---
    const revealElements = document.querySelectorAll('.scroll-reveal');
    
    if ('IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('reveal-active');
                    // Una vez revelado, no necesitamos observarlo más
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.15,
            rootMargin: "0px 0px -50px 0px" // Iniciar revelación un poco antes de que entre del todo
        });

        revealElements.forEach(el => revealObserver.observe(el));
    } else {
        // Fallback para navegadores antiguos
        revealElements.forEach(el => el.classList.add('reveal-active'));
    }

    // Botón de scroll down del Hero
    const scrollDownBtn = document.getElementById('scroll-down-btn');
    if (scrollDownBtn) {
        scrollDownBtn.addEventListener('click', (e) => {
            e.preventDefault();
            const targetSection = document.getElementById('features');
            window.scrollTo({
                top: targetSection.offsetTop - 100,
                behavior: 'smooth'
            });
        });
    }

    // Click en logo vuelve arriba
    const logoLink = document.getElementById('nav-logo-link');
    if (logoLink) {
        logoLink.addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
});
