(function () {
  "use strict";

  var PHONE_PREFIX = "+7 (";
  var PHONE_MAX_DIGITS = 11;
  var MEGATIMER_ID = "a98f2b278c3877cf471d545b9729c022";
  var TIMER_ACCENT = "#f26522";
  var TIMER_RING_BG = "#2a1408";

  function closeFancybox() {
    if (typeof jQuery !== "undefined" && jQuery.fancybox) {
      jQuery.fancybox.close();
    }
  }

  function digitsOnly(value) {
    return (value || "").replace(/\D/g, "");
  }

  function normalizeRuDigits(raw) {
    var d = digitsOnly(raw);
    if (!d.length) return "7";
    if (d.charAt(0) === "8") d = "7" + d.slice(1);
    if (d.charAt(0) !== "7") d = "7" + d;
    return d.slice(0, PHONE_MAX_DIGITS);
  }

  function formatRuPhone(raw) {
    var d = normalizeRuDigits(raw);
    var local = d.slice(1);
    if (!local.length) return PHONE_PREFIX;

    var out = "+7 (" + local.slice(0, 3);
    if (local.length > 3) out += ") " + local.slice(3, 6);
    if (local.length > 6) out += "-" + local.slice(6, 8);
    if (local.length > 8) out += "-" + local.slice(8, 10);
    return out;
  }

  function isValidRuPhone(value) {
    var d = normalizeRuDigits(value);
    return d.length === PHONE_MAX_DIGITS && d.charAt(0) === "7";
  }

  function initPhoneInput(input) {
    if (!input) return;

    input.value = formatRuPhone(input.value || PHONE_PREFIX);

    input.addEventListener("focus", function () {
      if (!digitsOnly(input.value).length) input.value = PHONE_PREFIX;
    });

    input.addEventListener("blur", function () {
      if (digitsOnly(input.value).length <= 1) input.value = PHONE_PREFIX;
    });

    input.addEventListener("keydown", function (e) {
      var start = input.selectionStart || 0;
      var end = input.selectionEnd || 0;
      if (e.key === "Backspace" && start <= 4 && end <= 4) {
        e.preventDefault();
        input.value = PHONE_PREFIX;
        input.setSelectionRange(4, 4);
        return;
      }
      if (e.key === "Delete" && start < 4) {
        e.preventDefault();
        input.setSelectionRange(4, 4);
      }
    });

    input.addEventListener("input", function () {
      input.value = formatRuPhone(input.value);
      input.setSelectionRange(input.value.length, input.value.length);
    });

    input.addEventListener("paste", function (e) {
      e.preventDefault();
      var text = (e.clipboardData || window.clipboardData).getData("text");
      input.value = formatRuPhone(text);
      input.setSelectionRange(input.value.length, input.value.length);
    });
  }

  function initFancybox() {
    if (typeof jQuery === "undefined" || !jQuery.fancybox) return;

    jQuery.fancybox.defaults.smallBtn = false;

    jQuery(document).on("click", ".js-open-callback", function (e) {
      e.preventDefault();
      jQuery.fancybox.open({
        src: "#modal-callback",
        type: "inline",
        opts: {
          touch: false,
          smallBtn: false,
          animationEffect: "fade",
          transitionEffect: "fade",
          afterShow: function (_instance, slide) {
            var phone =
              slide.$slide.find("#phone-input")[0] ||
              document.getElementById("phone-input");
            if (phone) {
              phone.value = formatRuPhone(phone.value);
              phone.setSelectionRange(phone.value.length, phone.value.length);
            }
          },
        },
      });
    });

    jQuery(document).on("click", ".js-modal-close", function (e) {
      e.preventDefault();
      closeFancybox();
    });
  }

  function recolorMegatimer() {
    var root = document.getElementById("timer" + MEGATIMER_ID);
    if (!root) return;

    var reds = ["#cc0000", "#c00", "#990000", "#800000", "#5b0f00"];
    root.querySelectorAll("[stroke], [fill], path, circle, line, rect").forEach(function (node) {
      ["stroke", "fill"].forEach(function (attr) {
        var val = (node.getAttribute(attr) || "").toLowerCase().replace(/\s/g, "");
        if (!val || val === "none" || val.indexOf("url(") === 0) return;
        if (reds.indexOf(val) >= 0 || val.indexOf("cc0000") >= 0) {
          node.setAttribute(attr, TIMER_ACCENT);
        }
        if (val === "#5b0f00" || val.indexOf("5b0f00") >= 0) {
          node.setAttribute(attr, TIMER_RING_BG);
        }
      });
    });
  }

  function scaleMegatimer() {
    var scaleWrap = document.querySelector(".promo__timer-scale");
    var mount = document.querySelector(".promo__timer-mount");
    if (!scaleWrap || !mount) return;

    var timerBaseWidth = 658;
    var available = scaleWrap.clientWidth || timerBaseWidth;
    var scale = Math.min(1, available / timerBaseWidth);

    mount.style.transform = "scale(" + scale + ")";
    scaleWrap.style.minHeight = Math.ceil(140 * scale) + "px";
    recolorMegatimer();
  }

  function initMegatimer() {
    var mount = document.getElementById("timer" + MEGATIMER_ID);
    if (!mount || mount.dataset.ready === "1") return;

    if (typeof MegaTimer === "undefined") {
      mount.innerHTML =
        '<p class="promo__timer-fallback">Таймер загружается… Проверьте интернет.</p>';
      return;
    }

    mount.dataset.ready = "1";

    try {
      new MegaTimer(MEGATIMER_ID, {
        view: [1, 1, 1, 1],
        type: {
          currentType: "1",
          params: { usertime: true, tz: "3", utc: 1780272000000 },
        },
        design: {
          type: "circle",
          params: {
            width: "3",
            radius: "61",
            line: "solid",
            "line-color": TIMER_ACCENT,
            background: "solid",
            "background-color": TIMER_RING_BG,
            direction: "direct",
            "number-font-size": "51",
            "number-font-color": "#ffffff",
            "separator-on": false,
            "text-on": true,
            "text-font-size": "15",
            "text-font-color": "#ffffff",
          },
        },
        designId: 8,
        theme: "black",
        width: 658,
        height: 130,
      }).run();
    } catch (err) {
      console.error(err);
      mount.innerHTML =
        '<p class="promo__timer-fallback">Не удалось запустить таймер. Обновите страницу.</p>';
      return;
    }

    window.setTimeout(scaleMegatimer, 100);
    window.setTimeout(scaleMegatimer, 800);
  }

  function initSwipers() {
    if (typeof Swiper === "undefined") return;

    if (document.querySelector(".gallery-swiper")) {
      new Swiper(".gallery-swiper", {
        slidesPerView: 1,
        spaceBetween: 20,
        loop: true,
        speed: 500,
        pagination: { el: ".gallery-swiper__pagination", clickable: true },
        navigation: {
          nextEl: ".gallery-swiper__next",
          prevEl: ".gallery-swiper__prev",
        },
        breakpoints: {
          768: { slidesPerView: 2, spaceBetween: 24 },
          1100: { slidesPerView: 3, spaceBetween: 28 },
        },
      });
    }
  }

  function initForm() {
    var form = document.getElementById("callback-form-el");
    var phoneInput = document.getElementById("phone-input");
    initPhoneInput(phoneInput);

    if (!form) return;

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!phoneInput) return;

      phoneInput.value = formatRuPhone(phoneInput.value);

      if (!isValidRuPhone(phoneInput.value)) {
        alert("Введите номер в формате +7 (XXX) XXX-XX-XX");
        phoneInput.focus();
        return;
      }

      alert("Заявка принята. Мы перезвоним по номеру " + phoneInput.value + ".");
      closeFancybox();
      phoneInput.value = PHONE_PREFIX;
    });
  }

  function init() {
    initFancybox();
    initForm();
    initSwipers();
    initMegatimer();

    window.addEventListener("resize", scaleMegatimer);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
