(function () {
  "use strict";

  /* CSS BACK TO TOP */
  var style = document.createElement("style");

  style.textContent = `
    #back-to-top {
      position: fixed;
      right: 20px;
      bottom: 22px;
      z-index: 9999;

      width: 46px;
      height: 46px;

      display: flex;
      align-items: center;
      justify-content: center;

      border: 1px solid #c7a66a;
      border-radius: 50%;

      background: rgba(36, 29, 19, 0.94);
      color: #e0c48c;

      font-size: 25px;
      font-weight: bold;
      line-height: 1;

      cursor: pointer;

      opacity: 0;
      visibility: hidden;
      pointer-events: none;

      box-shadow: 0 3px 12px rgba(0,0,0,.4);

      transition:
        opacity .3s ease,
        visibility .3s ease,
        background .3s ease,
        transform .3s ease;
    }

    #back-to-top.muncul {
      opacity: 1;
      visibility: visible;
      pointer-events: auto;
    }

    #back-to-top:hover {
      background: #76532f;
      color: #fff0c9;
      border-color: #e0c48c;
      transform: translateY(-4px);
    }

    #back-to-top:focus-visible {
      outline: 2px solid #e0c48c;
      outline-offset: 4px;
    }

    @media(max-width:560px) {
      #back-to-top {
        width: 42px;
        height: 42px;
        right: 13px;
        bottom: 16px;
        font-size: 23px;
      }
    }

    @media(prefers-reduced-motion:reduce) {
      #back-to-top {
        transition: none;
      }
    }
  `;

  document.head.appendChild(style);

  /* MEMBUAT TOMBOL */

  var tombol = document.createElement("button");

  tombol.id = "back-to-top";
  tombol.type = "button";
  tombol.textContent = "↑";
  tombol.setAttribute("aria-label", "Kembali ke atas");
  tombol.setAttribute("title", "Kembali ke atas");

  document.body.appendChild(tombol);

  /* MENGATUR KEMUNCULAN TOMBOL */

  function periksaGulir() {
    if (window.scrollY > 250) {
      tombol.classList.add("muncul");
    } else {
      tombol.classList.remove("muncul");
    }
  }

  /* KLIK TOMBOL */

  tombol.addEventListener("click", function () {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });

  window.addEventListener("scroll", periksaGulir, {
    passive: true
  });

  periksaGulir();

})();
