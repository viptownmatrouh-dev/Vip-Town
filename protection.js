/**
 * ═══════════════════════════════════════════════════════════
 * VIP TOWN Protection System v2.0
 * Converted from React to Vanilla JS for static HTML pages
 * ═══════════════════════════════════════════════════════════
 */
(function () {
    'use strict';

    let isLocked = false;

    // ─── LOCK SITE ───────────────────────────────────────
    function lockSite() {
        if (isLocked) return;
        isLocked = true;
        console.clear();
        console.log('%c 🔒 SITE LOCKED ', 'background: #dc2626; color: white; font-size: 30px; font-weight: bold; padding: 10px;');
        showOverlay();
    }

    // ─── SHOW PROTECTION OVERLAY ─────────────────────────
    function showOverlay() {
        // Remove existing overlay if any
        const existing = document.getElementById('vipProtectionOverlay');
        if (existing) existing.remove();

        const overlay = document.createElement('div');
        overlay.id = 'vipProtectionOverlay';
        overlay.innerHTML = `
            <style>
                #vipProtectionOverlay {
                    position: fixed; top: 0; left: 0; right: 0; bottom: 0;
                    z-index: 999999; display: flex; flex-direction: column;
                    align-items: center; justify-content: center;
                    background: #1a1a2e; color: white; padding: 24px;
                    text-align: center; font-family: 'Tajawal', sans-serif; direction: rtl;
                }
                #vipProtectionOverlay .shield-glow {
                    position: relative; margin-bottom: 32px;
                }
                #vipProtectionOverlay .shield-glow::before {
                    content: ''; position: absolute; inset: 0;
                    background: #FF6F00; filter: blur(60px); opacity: 0.2;
                    animation: pulse-glow 2s ease-in-out infinite;
                }
                @keyframes pulse-glow {
                    0%, 100% { opacity: 0.15; transform: scale(1); }
                    50% { opacity: 0.3; transform: scale(1.1); }
                }
                #vipProtectionOverlay .shield-icon {
                    position: relative; background: rgba(255,255,255,0.05);
                    border: 1px solid rgba(255,255,255,0.1);
                    padding: 32px; border-radius: 50%;
                    display: flex; align-items: center; justify-content: center;
                }
                #vipProtectionOverlay .shield-icon svg {
                    width: 80px; height: 80px; color: #FF6F00;
                }
                #vipProtectionOverlay h1 {
                    font-size: 32px; font-weight: 700; margin: 0 0 16px;
                    color: white;
                }
                #vipProtectionOverlay .lock-info {
                    display: flex; align-items: center; gap: 8px;
                    color: rgba(255,255,255,0.6); font-size: 18px;
                    margin-bottom: 24px; justify-content: center;
                }
                #vipProtectionOverlay .lock-info svg {
                    width: 20px; height: 20px; color: #FB923C;
                }
                #vipProtectionOverlay p {
                    max-width: 450px; color: rgba(255,255,255,0.4);
                    margin-bottom: 40px; line-height: 1.8; font-size: 15px;
                }
                #vipProtectionOverlay .btn-row {
                    display: flex; flex-wrap: wrap; justify-content: center; gap: 16px;
                }
                #vipProtectionOverlay .btn-reload {
                    display: flex; align-items: center; gap: 8px;
                    padding: 14px 32px; background: #EA580C;
                    color: white; border: none; border-radius: 50px;
                    font-weight: 700; font-size: 16px; cursor: pointer;
                    font-family: 'Tajawal', sans-serif;
                    box-shadow: 0 8px 25px rgba(234,88,12,0.3);
                    transition: background 0.3s;
                }
                #vipProtectionOverlay .btn-reload:hover { background: #F97316; }
                #vipProtectionOverlay .btn-home {
                    display: flex; align-items: center; gap: 8px;
                    padding: 14px 32px; background: rgba(255,255,255,0.05);
                    color: white; border: 1px solid rgba(255,255,255,0.1);
                    border-radius: 50px; font-weight: 700; font-size: 16px;
                    cursor: pointer; text-decoration: none;
                    font-family: 'Tajawal', sans-serif; transition: background 0.3s;
                }
                #vipProtectionOverlay .btn-home:hover { background: rgba(255,255,255,0.1); }
                #vipProtectionOverlay .security-level {
                    margin-top: 80px; opacity: 0.3; font-size: 11px;
                    letter-spacing: 3px; text-transform: uppercase;
                }
            </style>

            <div class="shield-glow">
                <div class="shield-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                        <path d="M12 8v4"/><path d="M12 16h.01"/>
                    </svg>
                </div>
            </div>

            <h1>تم اكتشاف محاولة فحص الكود</h1>

            <div class="lock-info">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                </svg>
                <span>هذا الموقع محمي بواسطة VIP TOWN System</span>
            </div>

            <p>لقد تم تقييد الوصول إلى المحتوى مؤقتاً بسبب استخدام أدوات المطورين أو محاولة نسخ الكود المصدري. يرجى إغلاق أدوات الفحص والمحاولة مرة أخرى.</p>

            <div class="btn-row">
                <button class="btn-reload" onclick="window.location.reload()">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>
                    إعادة تحميل الصفحة
                </button>
                <a href="index.html" class="btn-home">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
                    الرئيسية
                </a>
            </div>

            <div class="security-level">Security Level: Maximum Protocol</div>
        `;

        document.body.appendChild(overlay);
    }

    // ─── 1. DISABLE RIGHT-CLICK ──────────────────────────
    document.addEventListener('contextmenu', function (e) {
        e.preventDefault();
        return false;
    });

    // ─── 2. DISABLE KEYBOARD SHORTCUTS ───────────────────
    document.addEventListener('keydown', function (e) {
        // F12
        if (e.key === 'F12') {
            e.preventDefault();
            lockSite();
            return false;
        }

        // Ctrl+Shift+I, J, C (DevTools)
        if (e.ctrlKey && e.shiftKey && (e.key === 'I' || e.key === 'i' || e.key === 'J' || e.key === 'j' || e.key === 'C' || e.key === 'c')) {
            e.preventDefault();
            lockSite();
            return false;
        }

        // Ctrl+U (View Source)
        if (e.ctrlKey && (e.key === 'u' || e.key === 'U')) {
            e.preventDefault();
            lockSite();
            return false;
        }

        // Ctrl+S (Save)
        if (e.ctrlKey && (e.key === 's' || e.key === 'S')) {
            e.preventDefault();
            return false;
        }

        // Ctrl+P (Print)
        if (e.ctrlKey && (e.key === 'p' || e.key === 'P')) {
            e.preventDefault();
            return false;
        }
    });

    // ─── 3. DEVTOOLS DETECTION (Window Size) ─────────────
    setInterval(function () {
        var threshold = 160;
        if (window.outerWidth - window.innerWidth > threshold ||
            window.outerHeight - window.innerHeight > threshold) {
            lockSite();
        }
    }, 1000);

    // ─── 4. DEBUGGER DETECTION ───────────────────────────
    setInterval(function () {
        var start = Date.now();
        debugger;
        var end = Date.now();
        if (end - start > 100) {
            lockSite();
        }
    }, 2000);

    // ─── 5. PRINT PROTECTION ─────────────────────────────
    window.addEventListener('beforeprint', function () {
        document.body.style.visibility = 'hidden';
    });
    window.addEventListener('afterprint', function () {
        document.body.style.visibility = 'visible';
    });

    // ─── 6. DISABLE TEXT SELECTION (CSS) ──────────────────
    var style = document.createElement('style');
    style.textContent = 'body{-webkit-user-select:none;-moz-user-select:none;-ms-user-select:none;user-select:none}';
    document.head.appendChild(style);

    // ─── 7. DISABLE DRAG ─────────────────────────────────
    document.addEventListener('dragstart', function (e) {
        e.preventDefault();
        return false;
    });

    // ─── CONSOLE WATERMARK ───────────────────────────────
    console.log('%c 🔒 VIP TOWN Protected 🔒 ', 'background: #4A148C; color: #FF6F00; font-size: 24px; font-weight: bold; padding: 10px; border-radius: 5px;');

})();
