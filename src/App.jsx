import React from "react";
import {
  ArrowDownRight,
  ExternalLink,
  Mail,
  MessageCircle,
  MoveUpRight,
  Sparkles,
  X,
} from "lucide-react";

const h = React.createElement;
const LOCAL_ASSET_BASE = "./public/assets";
const COS_ASSET_BASE =
  "https://arno-1443612261.cos.ap-guangzhou.myqcloud.com/assets";

const assetBase =
  window.location.protocol === "file:" ? LOCAL_ASSET_BASE : COS_ASSET_BASE;

const asset = (path) => `${assetBase}/${path}`;
const restrictedVideoProps = {
  controlsList: "nodownload noplaybackrate noremoteplayback",
  disablePictureInPicture: true,
  disableRemotePlayback: true,
  onContextMenu: (event) => event.preventDefault(),
};

const heroVideoSrc = asset("video/hero-gaea-desert.mp4");
const heroPosterSrc = asset("video/hero-gaea-desert-poster.jpg");

const navItems = [
  ["首页", "#hero"],
  ["个人经历", "#experience"],
  ["精选项目", "#projects"],
  ["个人优势", "#strengths"],
  ["联系方式", "#contact"],
];

const navTranslations = {
  Experience: "个人经历",
  Projects: "精选项目",
  Strengths: "个人优势",
  Contact: "联系方式",
};

const metrics = [
  ["3+", "工作年限"],
  ["20+", "年均参与项目"],
  ["6+", "服务品牌 OPPO / VIVO / 一加 / 小米等等"],
];

const contacts = {
  email: "dengkunlong01@163.com",
  wechat: "DKL_4000",
  behance: "https://www.behance.net/dengkunlon9f5b",
};

const projectAsset = asset;
const projectTabs = ["精选", "移动终端", "家电空间", "数字人 / 角色", "地形 / 机器人", "个人创作"];

const projectData = [
  ["数字人序厅", "数字人 / 角色", "动态视频", "Digital Human", "2025", "projects/posters/digital-human-lobby.jpg", "featured/digital-human-lobby-90s.m4v", "数字人序厅 90s 影片，空间叙事、人物资产与沉浸式视觉节奏整合。", true, true],
  ["OPPO 极光潜望镜", "移动终端", "动态视频", "Mobile CG", "2026", "projects/posters/oppo-aurora-periscope.jpg", "featured/oppo-aurora-periscope.mp4", "手机影像卖点的动态视觉表达，强调光学结构、镜头运动与科技质感。", true, true],
  ["Xiaomi PS8A", "移动终端", "动态视频", "Audio Product CG", "2026", "projects/posters/xiaomi-ps8a.jpg", "featured/xiaomi-ps8a-cg.mp4", "横版产品 CG 影片，围绕音响材质、空间氛围与品牌级产品呈现展开。", true, true],
  ["OPPO Iceland 悬浮键盘", "移动终端", "动态视频", "Tablet Accessory CG", "2026", "projects/posters/oppo-iceland-keyboard.jpg", "featured/oppo-iceland-keyboard.mp4", "平板键盘 CG 交付片，突出悬浮结构、产品功能和高级硬件质感。", true, true],
  ["Gaea 沙漠", "地形 / 机器人", "动态视频", "Terrain Visual", "2025", "projects/posters/gaea-desert.jpg", "video/hero-gaea-desert.mp4", "沙漠地形与镜头氛围探索，强调自然地貌、尺度感与环境叙事。"],
  ["OPPO 潜望长焦", "移动终端", "动态视频", "Mobile Imaging", "2025", "projects/posters/oppo-telephoto.jpg", "projects/videos/auto/video-002.mp4", "围绕潜望长焦结构与影像能力，建立科技感与产品卖点的动态表达。"],
  ["OPPO 背照式传感器", "移动终端", "动态视频", "Sensor CG", "2025", "projects/posters/oppo-bsi-sensor.jpg", "projects/videos/auto/video-003.mp4", "以微观结构和光学路径呈现传感器特性，强化影像技术记忆点。"],
  ["V50e DECO", "移动终端", "动态视频", "CMF Detail", "2025", "projects/posters/v50e-deco.jpg", "projects/videos/auto/video-004.mp4", "手机 Deco 细节展示，聚焦镜组层次、材质边界和品牌识别。"],
  ["vivo X Fold5 通信流光", "移动终端", "动态视频", "Product Motion", "2025", "projects/posters/vivo-xfold5-light.jpg", "projects/videos/auto/video-005.mp4", "折叠屏通信视觉表现，以流光节奏组织功能信息与产品气质。"],
  ["vivo V70 全局直驱供电", "移动终端", "动态视频", "Product Motion", "2025", "projects/posters/vivo-v70-direct-power-6s.webp", "projects/videos/auto/video-006.mp4", "以能量流动和结构层次呈现芯片供电卖点，强调技术信息的视觉秩序。"],
  ["37互娱 发展历程", "数字人 / 角色", "动态视频", "Large Motion Source", "2025", "projects/posters/37-history-firstframe.webp", "projects/videos/auto/37-history-web.mp4", "企业发展历程影片项目，使用网页优化版做悬停预览与完整播放，保留超宽动态叙事节奏。"],
  ["OPPO 鸿雁一键即圈", "移动终端", "动态视频", "Product Motion", "2026", "projects/posters/oppo-hongyan-circle-mp4-firstframe.webp", "projects/videos/auto/oppo-hongyan-circle-hero-scene-20260616.mp4", "围绕手写笔与折叠手机的交互绘画场景展开，呈现从灵感圈选到创意生成的轻量化产品体验。"],
  ["OPPO 鸿雁手写笔", "移动终端", "动态视频", "Product Motion", "2026", "projects/posters/oppo-hongyan-stylus-firstframe.webp", "projects/videos/auto/video-012.mp4", "围绕手写笔交互场景展开动态表达，突出轻量化操作与产品生态。"],
  ["OPPO 鸿雁随口记", "移动终端", "动态视频", "Product Motion", "2026", "projects/posters/oppo-hongyan-note-firstframe.webp", "projects/videos/auto/video-013.mp4", "以信息捕捉和即时记录为核心，构建系统功能的动态视觉记忆点。"],
  ["一加 15T", "移动终端", "动态视频", "Product Film", "2026", "projects/posters/oneplus-15t.jpg", "projects/videos/auto/video-014.mp4", "硬件质感与性能气质结合的产品动态片段，突出速度和结构感。"],
  ["iGarden 水下清洁机", "地形 / 机器人", "动态视频", "Robot Product", "2026", "projects/posters/igarden-underwater-cleaner.jpg", "projects/videos/auto/video-015.mp4", "水下清洁机器人动态展示，结合场景功能与硬件产品表现。"],
  ["品牌视觉 2024", "商业作品", "美术帧", "Brand Visual", "2025", "projects/posters/auto/work-001.webp", "", "品牌视觉氛围帧，关注画面识别、材质质感与整体视觉调性。"],
  ["Gaea 沙漠定帧", "地形 / 机器人", "美术帧", "Terrain Frame", "2025", "projects/posters/auto/work-002.webp", "", "沙漠地形定帧，呈现尺度、光影和自然环境的叙事氛围。"],
  ["TOSHIBA_冰箱", "家电空间", "美术帧", "Appliance Gallery", "2025", "projects/galleries/toshiba-fridge/preview/10-layer.webp", "", "TOSHIBA 冰箱产品静帧整合，包含结构层级、软冷冻卖点和家居空间 KV。", false, false, [
    "projects/galleries/toshiba-fridge/10-layer.png",
    "projects/galleries/toshiba-fridge/soft-freeze.png",
    "projects/galleries/toshiba-fridge/japandi-style.png",
    "projects/galleries/toshiba-fridge/tmf-kv.png",
  ], [
    "projects/galleries/toshiba-fridge/preview/10-layer.webp",
    "projects/galleries/toshiba-fridge/preview/soft-freeze.webp",
    "projects/galleries/toshiba-fridge/preview/japandi-style.webp",
    "projects/galleries/toshiba-fridge/preview/tmf-kv.webp",
  ]],
  ["TOSHIBA_微烤炉", "家电空间", "美术帧", "Appliance Gallery", "2025", "projects/galleries/toshiba-microwave/preview/flame-protection.webp", "", "TOSHIBA 微烤炉产品静帧整合，包含炉灶安全、控制面板、纳米清洁、恒温和厨房场景 KV。", false, false, [
    "projects/galleries/toshiba-microwave/flame-protection.png",
    "projects/galleries/toshiba-microwave/control-panel.png",
    "projects/galleries/toshiba-microwave/nano-clean.png",
    "projects/galleries/toshiba-microwave/constant-temp.png",
    "projects/galleries/toshiba-microwave/food.png",
    "projects/galleries/toshiba-microwave/cooker-range-kv.png",
    "projects/galleries/toshiba-microwave/all-in-one.png",
  ], [
    "projects/galleries/toshiba-microwave/preview/flame-protection.webp",
    "projects/galleries/toshiba-microwave/preview/control-panel.webp",
    "projects/galleries/toshiba-microwave/preview/nano-clean.webp",
    "projects/galleries/toshiba-microwave/preview/constant-temp.webp",
    "projects/galleries/toshiba-microwave/preview/food.webp",
    "projects/galleries/toshiba-microwave/preview/cooker-range-kv.webp",
    "projects/galleries/toshiba-microwave/preview/all-in-one.webp",
  ]],
  ["厨房空间 OP1", "家电空间", "美术帧", "Interior Frame", "2025", "projects/posters/auto/work-014.webp", "", "厨房空间场景视觉，整合家电、空间光影和生活方式表达。"],
  ["Midea_X23", "家电空间", "美术帧", "Appliance Gallery", "2025", "projects/galleries/midea-x23/preview/exploded-01.webp", "", "Midea_X23 产品结构与细节静帧整合，包含爆炸图、控制面板特写和近景材质展示。", false, false, [
    "projects/galleries/midea-x23/exploded-01.png",
    "projects/galleries/midea-x23/detail-bright.png",
    "projects/galleries/midea-x23/exploded-02-wide.png",
    "projects/galleries/midea-x23/exploded-02-close.png",
    "projects/galleries/midea-x23/close-01.png",
    "projects/galleries/midea-x23/close-02.png",
  ], [
    "projects/galleries/midea-x23/preview/exploded-01.webp",
    "projects/galleries/midea-x23/preview/detail-bright.webp",
    "projects/galleries/midea-x23/preview/exploded-02-wide.webp",
    "projects/galleries/midea-x23/preview/exploded-02-close.webp",
    "projects/galleries/midea-x23/preview/close-01.webp",
    "projects/galleries/midea-x23/preview/close-02.webp",
  ]],
  ["VIVO V60", "移动终端", "美术帧", "Mobile Gallery", "2025", "projects/galleries/vivo-v60/preview/handheld.webp", "", "VIVO V60 莓紫产品静帧整合，包含手持、Deco、抗摔屏和曲面屏视觉。", false, false, [
    "projects/galleries/vivo-v60/clean/handheld.webp",
    "projects/galleries/vivo-v60/clean/deco.webp",
    "projects/galleries/vivo-v60/clean/drop-resistant-screen.webp",
    "projects/galleries/vivo-v60/clean/curved-screen.webp",
  ], [
    "projects/galleries/vivo-v60/preview/handheld.webp",
    "projects/galleries/vivo-v60/preview/deco.webp",
    "projects/galleries/vivo-v60/preview/drop-resistant-screen.webp",
    "projects/galleries/vivo-v60/preview/curved-screen.webp",
  ]],
  ["vivo V70 芯片", "移动终端", "美术帧", "Chip Visual", "2025", "projects/posters/auto/work-023.webp", "", "芯片卖点视觉，以结构、能量感和技术信息建立产品记忆点。"],
  ["数字人葱妹", "数字人 / 角色", "美术帧", "Character Gallery", "2025", "projects/posters/auto/work-030.webp", "", "数字人葱妹角色静帧整合，包含全身、面部、侧视和背视资产展示。", false, false, [
    "projects/posters/auto/work-033.webp",
    "projects/posters/auto/work-030.webp",
    "projects/posters/auto/work-031.webp",
    "projects/posters/auto/work-032.webp",
  ]],
  ["Midea ROBOT", "地形 / 机器人", "美术帧", "Robot Gallery", "2025", "projects/galleries/midea-robot/scene-01.png", "", "Midea 机器人场景静帧整合，围绕未来家居空间、产品状态和环境氛围展开。", false, false, [
    "projects/galleries/midea-robot/scene-01.png",
    "projects/galleries/midea-robot/scene-02.png",
    "projects/galleries/midea-robot/scene-03.png",
  ]],
  ["Lumo 内光学变焦", "移动终端", "动态视频", "Mobile Imaging", "2026", "projects/posters/auto/work-037.webp", "projects/videos/auto/oppo-lumo-inner-optical-zoom-20260615.mp4", "手机光学变焦动态片段，强调镜头结构、光路层次和科技感。"],
  ["OPPO 星塔", "移动终端", "美术帧", "Mobile Frame", "2026", "projects/posters/auto/work-038.webp", "", "手机产品主视觉大稿，关注产品结构、材质和画面冲击力。"],
  ["VIVO Y31D 防水防摔", "移动终端", "美术帧", "Feature Frame", "2026", "projects/posters/auto/work-039.webp", "", "防水防摔功能视觉，以环境冲击和产品防护建立卖点表达。"],
  ["胖虎", "数字人 / 角色", "美术帧", "Character Gallery", "Personal", "projects/galleries/panghu/front.jpg", "", "胖虎 IP 角色静帧整合，包含正视、侧视和三张情绪姿态展示。", false, false, [
    "projects/galleries/panghu/front.jpg",
    "projects/galleries/panghu/side.jpg",
    "projects/galleries/panghu/pose-1.jpg",
    "projects/galleries/panghu/pose-2.jpg",
    "projects/galleries/panghu/pose-3.jpg",
  ]],
  ["小米 SU7 Ultra", "个人创作", "美术帧", "Personal CG", "Personal", "projects/posters/auto/work-048.webp", "", "小米汽车美术渲染帧整合，探索速度感、材质反射与高性能产品叙事。", false, false, [
    "projects/posters/auto/work-048.webp",
    "projects/posters/auto/work-049.webp",
    "projects/posters/auto/work-050.webp",
    "projects/posters/auto/work-051.webp",
  ]],
];

const projects = projectData.map(([title, category, mediaType, type, year, poster, video, detail, featured = false, autoplay = false, gallery = null, galleryThumbs = null]) => ({
  title,
  category,
  mediaType,
  type,
  year,
  poster: projectAsset(poster),
  video: video ? projectAsset(video) : undefined,
  detail,
  featured,
  autoplay,
  gallery: gallery?.map(projectAsset),
  galleryThumbs: galleryThumbs?.map(projectAsset),
}));

const strengths = [
  {
    title: "3D Visual Rendering",
    body: "熟练运用 C4D、渲染与后期流程，关注材质、光影、构图和商业质感。",
  },
  {
    title: "Motion Direction",
    body: "以镜头节奏和信息层级驱动动态设计，让产品卖点更清晰、更有记忆点。",
  },
  {
    title: "AI-assisted Design",
    body: "将 AI 视觉探索、概念发散与制作流程结合，用更快速度建立方向感。",
  },
  {
    title: "Brand/Product System",
    body: "兼顾创意表达与品牌落地，能在视觉风格、产品叙事和交付效率之间取得平衡。",
  },
];

function handleAnchorClick(event, href) {
  if (!href?.startsWith("#")) {
    return;
  }

  const target = document.querySelector(href);
  if (!target) {
    return;
  }

  event.preventDefault();
  navigateToSection(href, true);
}

function getSectionScrollTop(href) {
  const target = document.querySelector(href);
  if (!target) {
    return null;
  }

  const header = document.querySelector(".site-header");
  const headerHeight = header?.getBoundingClientRect().height ?? 0;
  const offset = href === "#hero" ? 0 : headerHeight + 36;
  return Math.max(0, target.getBoundingClientRect().top + window.scrollY - offset);
}

function setPageScroll(top) {
  window.scrollTo({ top, behavior: "auto" });
  document.documentElement.scrollTop = top;
  document.body.scrollTop = top;
}

function navigateToSection(href, updateHash = false) {
  const scroll = () => {
    const top = getSectionScrollTop(href);
    if (top === null) {
      return;
    }

    setPageScroll(top);
  };

  scroll();
  window.requestAnimationFrame(scroll);
  window.setTimeout(scroll, 80);

  if (updateHash && window.location.hash !== href) {
    window.history.pushState(null, "", href);
  }
}

function jumpToSection(href) {
  const target = document.querySelector(href);
  if (!target) {
    return;
  }

  target.scrollIntoView({ behavior: "auto", block: "start" });
}

function iconButton(icon, text, href, extraProps = {}) {
  return h(
    "a",
    {
      className: "button",
      href,
      onClick: (event) => handleAnchorClick(event, href),
      ...extraProps,
    },
    h(icon, { size: 18, strokeWidth: 1.8 }),
    h("span", null, text),
  );
}

function Header() {
  const [isFloating, setIsFloating] = React.useState(false);

  React.useEffect(() => {
    const updateHeaderState = () => {
      setIsFloating(window.scrollY >= window.innerHeight * 0.82);
    };

    const handleFixedNavClickCapture = (event) => {
      const links = Array.from(
        document.querySelectorAll(".site-header a[href^='#'], .side-rail a[href^='#']"),
      );
      const link = links.find((item) => {
        const rect = item.getBoundingClientRect();
        return (
          event.clientX >= rect.left &&
          event.clientX <= rect.right &&
          event.clientY >= rect.top &&
          event.clientY <= rect.bottom
        );
      });

      if (!link) {
        return;
      }

      const href = link.getAttribute("href");
      if (!href) {
        return;
      }

      event.preventDefault();
      event.stopPropagation();
      navigateToSection(href, true);
    };

    updateHeaderState();
    window.addEventListener("scroll", updateHeaderState, { passive: true });
    window.addEventListener("resize", updateHeaderState);
    document.addEventListener("click", handleFixedNavClickCapture, true);

    return () => {
      window.removeEventListener("scroll", updateHeaderState);
      window.removeEventListener("resize", updateHeaderState);
      document.removeEventListener("click", handleFixedNavClickCapture, true);
    };
  }, []);

  return h(
    "header",
    { className: `site-header ${isFloating ? "site-header-floating" : ""}` },
    h(
      "a",
      {
        className: "brand",
        href: "#hero",
        "aria-label": "Arno home",
        onClick: (event) => handleAnchorClick(event, "#hero"),
      },
      "ARNO",
    ),
    h(
      "nav",
      { className: "top-nav", "aria-label": "主导航" },
      navItems.slice(1).map(([label, href]) =>
        h("a", { key: label, href, onClick: (event) => handleAnchorClick(event, href) }, label),
      ),
    ),
    h("div", { className: "header-spacer", "aria-hidden": "true" }),
  );
}

function SideRail() {
  return h(
    "aside",
    { className: "side-rail", "aria-label": "分区导航" },
    navItems.map(([label, href], index) =>
      h(
        "a",
        {
          key: label,
          href,
          "aria-label": label,
          onClick: (event) => handleAnchorClick(event, href),
          onPointerDown: (event) => handleAnchorClick(event, href),
        },
        h("span", null, String(index + 1).padStart(2, "0")),
        h("i", null),
      ),
    ),
  );
}

function SectionTitle({ eyebrow, title, align = "left" }) {
  return h(
    "div",
    { className: `section-title section-title-${align} motion-title` },
    h("span", { className: "eyebrow" }, eyebrow),
    h("h2", null, title),
  );
}

function useScrollRevealMotion() {
  React.useEffect(() => {
    const sections = Array.from(document.querySelectorAll(".motion-section"));
    if (!sections.length) {
      return undefined;
    }

    const getClassName = (element) => {
      if (!element) {
        return "";
      }

      return typeof element.className === "string" ? element.className : element.getAttribute("class") || "";
    };
    const hasClass = (element, className) => getClassName(element).split(/\s+/).includes(className);
    const addClass = (element, className) => {
      if (!element || hasClass(element, className)) {
        return;
      }

      if (element.classList && typeof element.classList.add === "function") {
        element.classList.add(className);
        return;
      }

      element.setAttribute("class", `${getClassName(element)} ${className}`.trim());
    };
    const removeClass = (element, className) => {
      if (!element || !hasClass(element, className)) {
        return;
      }

      if (element.classList && typeof element.classList.remove === "function") {
        element.classList.remove(className);
        return;
      }

      element.setAttribute(
        "class",
        getClassName(element)
          .split(/\s+/)
          .filter((item) => item && item !== className)
          .join(" "),
      );
    };

    addClass(document.body, "motion-ready");

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      sections.forEach((section) => addClass(section, "is-inview"));
      return () => {
        removeClass(document.body, "motion-ready");
      };
    }

    let frame = 0;
    let observer;
    let fallbackTimer = 0;
    let fallbackApplied = false;
    let manualRevealActive = false;
    let revealVisibleSections = () => {};
    const mediaItems = Array.from(document.querySelectorAll(".motion-media"));
    const scheduleFrame = (callback) =>
      typeof window.requestAnimationFrame === "function"
        ? window.requestAnimationFrame(callback)
        : window.setTimeout(callback, 16);
    const cancelFrame = (id) =>
      typeof window.cancelAnimationFrame === "function"
        ? window.cancelAnimationFrame(id)
        : window.clearTimeout(id);
    const addMotionListener = (eventName, handler, options) => {
      if (typeof window.addEventListener === "function") {
        window.addEventListener(eventName, handler, options);
        return window;
      }

      if (typeof document.addEventListener === "function") {
        document.addEventListener(eventName, handler, options);
        return document;
      }

      return null;
    };
    const removeMotionListener = (target, eventName, handler) => {
      if (target && typeof target.removeEventListener === "function") {
        target.removeEventListener(eventName, handler);
      }
    };
    const listenerTargets = [];

    const updateParallax = () => {
      frame = 0;
      const viewportHeight = window.innerHeight || 1;

      mediaItems.forEach((item) => {
        const rect = item.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > viewportHeight) {
          return;
        }

        const progress = (rect.top + rect.height * 0.5 - viewportHeight * 0.5) / viewportHeight;
        const clamped = Math.max(-1, Math.min(1, progress));
        item.style.setProperty("--parallax-y", `${(clamped * -22).toFixed(2)}px`);
      });
    };

    const requestParallax = () => {
      if (frame) {
        return;
      }

      frame = scheduleFrame(updateParallax);
    };

    const applyFallbackMotion = () => {
      if (fallbackApplied) {
        return;
      }

      fallbackApplied = true;

      revealVisibleSections = () => {
        const viewportHeight = window.innerHeight || document.documentElement.clientHeight || 1;

        sections.forEach((section) => {
          const rect = section.getBoundingClientRect();
          const isVisible = rect.top < viewportHeight * 0.84 && rect.bottom > viewportHeight * 0.12;

          if (isVisible) {
            addClass(section, "is-inview");
          } else {
            removeClass(section, "is-inview");
          }
        });
      };

      if (typeof window.IntersectionObserver === "function") {
        observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                addClass(entry.target, "is-inview");
              } else {
                removeClass(entry.target, "is-inview");
              }
            });
          },
          { rootMargin: "0px 0px -18% 0px", threshold: 0.18 },
        );

        sections.forEach((section) => observer.observe(section));
      } else {
        manualRevealActive = true;
        const scrollTarget = addMotionListener("scroll", revealVisibleSections, { passive: true });
        const resizeTarget = addMotionListener("resize", revealVisibleSections);

        listenerTargets.push(["scroll", revealVisibleSections, scrollTarget]);
        listenerTargets.push(["resize", revealVisibleSections, resizeTarget]);

        if (!scrollTarget && !resizeTarget) {
          sections.forEach((section) => addClass(section, "is-inview"));
        } else {
          fallbackTimer = window.setTimeout(revealVisibleSections, 120);
        }
      }

      revealVisibleSections();
      updateParallax();
      listenerTargets.push(["scroll", requestParallax, addMotionListener("scroll", requestParallax, { passive: true })]);
      listenerTargets.push(["resize", requestParallax, addMotionListener("resize", requestParallax)]);
    };

    try {
      applyFallbackMotion();
    } catch (error) {
      sections.forEach((section) => addClass(section, "is-inview"));
    }

    return () => {
      window.clearTimeout(fallbackTimer);
      if (frame) {
        cancelFrame(frame);
      }

      observer?.disconnect();
      if (manualRevealActive) {
        removeMotionListener(listenerTargets.find(([eventName, handler]) => eventName === "scroll" && handler === revealVisibleSections)?.[2], "scroll", revealVisibleSections);
        removeMotionListener(listenerTargets.find(([eventName, handler]) => eventName === "resize" && handler === revealVisibleSections)?.[2], "resize", revealVisibleSections);
      }
      removeMotionListener(listenerTargets.find(([eventName, handler]) => eventName === "scroll" && handler === requestParallax)?.[2], "scroll", requestParallax);
      removeMotionListener(listenerTargets.find(([eventName, handler]) => eventName === "resize" && handler === requestParallax)?.[2], "resize", requestParallax);
      removeClass(document.body, "motion-ready");
    };
  }, []);
}

function IntroOverlay({ onComplete }) {
  const [isVisible, setIsVisible] = React.useState(() => !window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  React.useEffect(() => {
    if (!isVisible) {
      onComplete?.();
      return undefined;
    }

    document.body.classList.add("intro-lock");
    const finishIntro = () => {
      setIsVisible(false);
      document.body.classList.remove("intro-lock");
      onComplete?.();
      window.dispatchEvent(new Event("arno:intro-complete"));
    };
    const timer = window.setTimeout(() => {
      finishIntro();
    }, 3200);

    return () => {
      window.clearTimeout(timer);
      document.body.classList.remove("intro-lock");
    };
  }, [isVisible, onComplete]);

  if (!isVisible) {
    return null;
  }

  return h(
    "div",
    { className: "intro-overlay", "aria-hidden": "true" },
    h(
      "div",
      { className: "intro-hero-preview" },
      h("img", {
        src: heroPosterSrc,
        alt: "",
        draggable: false,
      }),
      h("div", { className: "intro-preview-shade" }),
    ),
    h("div", { className: "intro-title" }, "Arno art"),
    h("div", { className: "intro-outline" }, "Arno art"),
    h("div", { className: "intro-aperture" }),
  );
}

function Hero({ isVideoActive }) {
  const videoRef = React.useRef(null);

  React.useEffect(() => {
    const video = videoRef.current;
    if (!video) {
      return;
    }

    const playVideo = () => {
      video.muted = true;
      video.loop = true;
      video.autoplay = true;
      video.play().catch(() => {});
    };

    if (isVideoActive) {
      playVideo();
      const timers = [120, 420, 900].map((delay) => window.setTimeout(playVideo, delay));
      const playOnInteraction = () => playVideo();

      window.addEventListener("pointerdown", playOnInteraction, { once: true });

      return () => {
        timers.forEach((timer) => window.clearTimeout(timer));
        window.removeEventListener("pointerdown", playOnInteraction);
      };
    } else {
      video.pause();
      video.currentTime = 0;
    }
  }, [isVideoActive]);

  React.useEffect(() => {
    const playAfterIntro = () => {
      const video = videoRef.current;
      if (!video) {
        return;
      }

      video.muted = true;
      video.loop = true;
      video.autoplay = true;
      video.play().catch(() => {});
    };

    window.addEventListener("arno:intro-complete", playAfterIntro);
    return () => window.removeEventListener("arno:intro-complete", playAfterIntro);
  }, []);

  return h(
    "section",
    { className: "hero", id: "hero" },
    h("video", {
      ...restrictedVideoProps,
      key: isVideoActive ? "hero-video-active" : "hero-video-idle",
      ref: videoRef,
      className: "hero-video",
      src: heroVideoSrc,
      poster: heroPosterSrc,
      autoPlay: isVideoActive,
      muted: true,
      defaultMuted: true,
      loop: true,
      playsInline: true,
      preload: "auto",
    }),
    h("div", { className: "hero-shade" }),
    h(
      "div",
      { className: "hero-inner shell hero-layout hero-centered" },
      h(
        "div",
        { className: "hero-copy" },
        h("div", { className: "hero-kicker" }, "Creative Direction / Motion Design / AI Visual"),
        h("h1", null, "Arno"),
        h(
          "p",
          { className: "hero-subtitle" },
          "产品渲染 · 动态设计师 · AI 设计师",
        ),
        h(
          "div",
          { className: "hero-actions" },
          iconButton(MessageCircle, "联系合作", "#contact"),
          iconButton(ArrowDownRight, "精选项目", "#projects", { className: "button button-ghost" }),
        ),
      ),
    ),
    h(
      "div",
      { className: "hero-footer shell" },
      h("span", null, "Based in China"),
      h("span", null, "3D Visual Rendering / Product Motion / Brand Dynamic"),
    ),
  );
}

function CountUpNumber({ value }) {
  const ref = React.useRef(null);
  const parsed = React.useMemo(() => {
    const match = String(value).match(/^(\d+)(.*)$/);
    return {
      target: match ? Number(match[1]) : 0,
      suffix: match ? match[2] : "",
    };
  }, [value]);
  const [display, setDisplay] = React.useState(() => {
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return parsed.target;
    }
    return 0;
  });

  React.useEffect(() => {
    const node = ref.current;
    if (!node || parsed.target <= 0) return undefined;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      setDisplay(parsed.target);
      return undefined;
    }

    let frame = 0;
    let startTime = 0;
    const duration = 1450;
    const easeOutQuart = (t) => 1 - Math.pow(1 - t, 4);

    const animate = (time) => {
      if (!startTime) startTime = time;
      const progress = Math.min((time - startTime) / duration, 1);
      setDisplay(Math.round(parsed.target * easeOutQuart(progress)));
      if (progress < 1) {
        frame = requestAnimationFrame(animate);
      }
    };

    const start = () => {
      cancelAnimationFrame(frame);
      startTime = 0;
      setDisplay(0);
      frame = requestAnimationFrame(animate);
    };

    const stop = () => {
      cancelAnimationFrame(frame);
      startTime = 0;
      setDisplay(0);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          start();
        } else {
          stop();
        }
      },
      { threshold: 0.42 },
    );

    observer.observe(node);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [parsed.target]);

  return h("strong", { ref, className: "count-up", "aria-label": value }, `${display}${parsed.suffix}`);
}

function Experience() {
  return h(
    "section",
    { className: "experience section-band motion-section", id: "experience" },
    h(
      "div",
      { className: "shell experience-grid" },
      h(
        "div",
        { className: "portrait-panel motion-card", style: { "--motion-delay": 0 } },
        h("img", {
          src: asset("profile/arno-profile-cover.png"),
          alt: "Arno abstract dark portrait placeholder",
        }),
        h("div", { className: "portrait-caption" }, "ARNO / 01"),
      ),
      h(
        "div",
        { className: "experience-copy" },
        h(SectionTitle, {
          eyebrow: "Profile",
          title: "在产品、品牌与动态视觉之间建立高级叙事。",
        }),
        h(
          "p",
          { className: "motion-copy", style: { "--motion-delay": 1 } },
          "专注 3D 视觉渲染经验，熟练运用 C4D、AE 等主流软件，擅长品牌视觉动态、产品动画，兼顾创意表达与商业落地。注重画面质感与节奏把控，善于结合品牌需求打造吸睛、沉浸式视觉体验。",
        ),
        h(
          "div",
          { className: "metrics" },
          metrics.map(([value, label], index) =>
            h(
              "div",
              { className: "metric motion-card", key: label, style: { "--motion-delay": 2 + index } },
              h(CountUpNumber, { value }),
              h("span", null, label),
            ),
          ),
        ),
      ),
    ),
  );
}

function Projects() {
  const [activeCategory, setActiveCategory] = React.useState("精选");
  const [hoveredProject, setHoveredProject] = React.useState(null);
  const [activeVideo, setActiveVideo] = React.useState(null);
  const [activeGallery, setActiveGallery] = React.useState(null);
  const [activeGalleryIndex, setActiveGalleryIndex] = React.useState(0);
  const [isProjectGridVisible, setIsProjectGridVisible] = React.useState(false);
  const handleCategoryChange = React.useCallback((event, tab) => {
    event?.preventDefault?.();
    event?.stopPropagation?.();
    setHoveredProject(null);
    setActiveCategory(tab);
  }, []);
  const visibleProjects = projects.filter((project) => {
    if (activeCategory === "精选") {
      return project.featured;
    }

    if (activeCategory === "动态视频" || activeCategory === "美术帧") {
      return project.mediaType === activeCategory;
    }

    return project.category === activeCategory;
  });

  const closeLightbox = React.useCallback(() => {
    setActiveVideo(null);
    setActiveGallery(null);
  }, []);

  const shiftGallery = React.useCallback(
    (direction) => {
      const total = activeGallery?.gallery?.length ?? 0;
      if (!total) {
        return;
      }

      setActiveGalleryIndex((current) => (current + direction + total) % total);
    },
    [activeGallery],
  );

  const openProject = (project) => {
    if (project.video) {
      setActiveVideo(project);
      return;
    }

    if (project.gallery?.length) {
      setActiveGallery(project);
      setActiveGalleryIndex(0);
    }
  };

  React.useEffect(() => {
    const section = document.querySelector("#projects");
    if (!section) {
      return undefined;
    }

    const updateProjectGridVisibility = () => {
      const rect = section.getBoundingClientRect();
      const viewportHeight = window.innerHeight || document.documentElement.clientHeight || 1;
      const isVisible = rect.top < viewportHeight * 0.9 && rect.bottom > viewportHeight * 0.05;

      setIsProjectGridVisible(isVisible);

      if (isVisible) {
        section.classList.add("is-inview");
      }
    };

    const frame = window.requestAnimationFrame(updateProjectGridVisibility);
    const timer = window.setTimeout(updateProjectGridVisibility, 80);

    window.addEventListener("scroll", updateProjectGridVisibility, { passive: true });
    window.addEventListener("resize", updateProjectGridVisibility);

    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(timer);
      window.removeEventListener("scroll", updateProjectGridVisibility);
      window.removeEventListener("resize", updateProjectGridVisibility);
    };
  }, [activeCategory]);

  React.useEffect(() => {
    if (!activeVideo && !activeGallery) {
      return undefined;
    }

    document.body.classList.add("video-lightbox-open");
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        closeLightbox();
        return;
      }

      if (!activeGallery) {
        return;
      }

      if (event.key === "ArrowRight") {
        shiftGallery(1);
      }

      if (event.key === "ArrowLeft") {
        shiftGallery(-1);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.classList.remove("video-lightbox-open");
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeVideo, activeGallery, closeLightbox, shiftGallery]);

  return h(
    "section",
    { className: "projects works-showcase section-band motion-section", id: "projects" },
    h(
      "div",
      { className: "shell" },
      h(SectionTitle, {
      eyebrow: "Selected Projects",
      title: "精选项目",
      }),
      h(
        "div",
        { className: "project-tabs motion-card", role: "tablist", "aria-label": "作品分类", style: { "--motion-delay": 1 } },
        projectTabs.map((tab) =>
          h(
            "button",
            {
              type: "button",
              className: `project-tab ${activeCategory === tab ? "is-active" : ""}`,
              role: "tab",
              "aria-selected": activeCategory === tab,
              onClick: (event) => handleCategoryChange(event, tab),
              onPointerDown: (event) => handleCategoryChange(event, tab),
              key: tab,
            },
            tab,
          ),
        ),
      ),
      h(
        "div",
        { className: `project-grid ${isProjectGridVisible ? "is-grid-visible" : ""}`, key: activeCategory },
        visibleProjects.map((project, index) => {
          const shouldRenderVideo = project.video && (project.autoplay || hoveredProject === project.title);
          const hasGallery = Boolean(project.gallery?.length);
          const isInteractive = Boolean(project.video || hasGallery);

          return h(
            "article",
            {
              className: `project-card case-card motion-card ${project.video ? "has-video" : ""} ${hasGallery ? "has-gallery" : ""}`,
              key: project.title,
              role: isInteractive ? "button" : undefined,
              tabIndex: isInteractive ? 0 : undefined,
              "aria-label": isInteractive ? `${project.video ? "播放" : "查看"} ${project.title}` : undefined,
              onClick: () => isInteractive && openProject(project),
              onKeyDown: (event) => {
                if (!isInteractive || (event.key !== "Enter" && event.key !== " ")) {
                  return;
                }

                event.preventDefault();
                openProject(project);
              },
              onMouseEnter: () => project.video && setHoveredProject(project.title),
              onMouseLeave: () => project.video && setHoveredProject(null),
              onPointerEnter: () => project.video && setHoveredProject(project.title),
              onPointerLeave: () => project.video && setHoveredProject(null),
              style: { "--case-index": index, "--motion-delay": 2 + index },
            },
            h(
              "figure",
              { className: "case-media motion-media" },
              h("img", { src: project.poster, alt: project.title, loading: "lazy" }),
              shouldRenderVideo
                ? h("video", {
                    ...restrictedVideoProps,
                    className: "case-video",
                    src: project.video,
                    poster: project.poster,
                    muted: true,
                    loop: true,
                    playsInline: true,
                    autoPlay: true,
                    preload: project.autoplay ? "metadata" : "none",
                  })
                : null,
              project.video
                ? h("span", { className: "case-play-label" }, project.autoplay ? "Auto Play" : "Motion")
                : hasGallery
                  ? h("span", { className: "case-play-label" }, "Gallery")
                  : null,
            ),
            h(
              "div",
              { className: "case-meta" },
              h("span", null, `${String(index + 1).padStart(2, "0")} · ${project.mediaType} · ${project.type} · ${project.year}`),
              h("h3", null, project.title),
              h("p", null, project.detail),
            ),
          );
        }),
      ),
      activeVideo
        ? h(
            "div",
            {
              className: "video-lightbox",
              role: "dialog",
              "aria-modal": true,
              "aria-label": `${activeVideo.title} 视频播放`,
              onClick: closeLightbox,
            },
            h(
              "div",
              { className: "video-lightbox-panel", onClick: (event) => event.stopPropagation() },
              h(
                "button",
                {
                  type: "button",
                  className: "video-lightbox-close",
                  "aria-label": "关闭视频",
                  onMouseDown: (event) => {
                    event.stopPropagation();
                    closeLightbox();
                  },
                  onClick: closeLightbox,
                },
                h(X, { size: 20, strokeWidth: 1.8 }),
              ),
              h(
                "div",
                { className: "video-lightbox-media" },
                h("video", {
                  ...restrictedVideoProps,
                  src: activeVideo.video,
                  poster: activeVideo.poster,
                  controls: true,
                  autoPlay: true,
                  muted: false,
                  playsInline: true,
                  preload: "auto",
                }),
              ),
              h(
                "div",
                { className: "video-lightbox-meta" },
                h("span", null, `${activeVideo.mediaType} · ${activeVideo.type} · ${activeVideo.year}`),
                h("h3", null, activeVideo.title),
              ),
            ),
          )
        : null,
      activeGallery
        ? h(
            "div",
            {
              className: "video-lightbox gallery-lightbox",
              role: "dialog",
              "aria-modal": true,
              "aria-label": `${activeGallery.title} 图库`,
              onClick: closeLightbox,
            },
            h(
              "div",
              { className: "video-lightbox-panel gallery-lightbox-panel", onClick: (event) => event.stopPropagation() },
              h(
                "button",
                {
                  type: "button",
                  className: "video-lightbox-close",
                  "aria-label": "关闭图库",
                  onMouseDown: (event) => {
                    event.stopPropagation();
                    closeLightbox();
                  },
                  onClick: closeLightbox,
                },
                h(X, { size: 20, strokeWidth: 1.8 }),
              ),
              h(
                "button",
                {
                  type: "button",
                  className: "gallery-nav gallery-nav-prev",
                  "aria-label": "上一张",
                  onClick: () => shiftGallery(-1),
                },
                "‹",
              ),
              h(
                "button",
                {
                  type: "button",
                  className: "gallery-nav gallery-nav-next",
                  "aria-label": "下一张",
                  onClick: () => shiftGallery(1),
                },
                "›",
              ),
              h(
                "div",
                {
                  className: "gallery-lightbox-media",
                  onWheel: (event) => {
                    event.preventDefault();
                    shiftGallery(event.deltaY > 0 ? 1 : -1);
                  },
                },
                h("img", {
                  src: activeGallery.gallery[activeGalleryIndex],
                  alt: `${activeGallery.title} ${activeGalleryIndex + 1}`,
                }),
              ),
              h(
                "div",
                { className: "gallery-thumbs", "aria-label": "图库缩略图" },
                (activeGallery.galleryThumbs ?? activeGallery.gallery).map((src, thumbIndex) =>
                  h(
                    "button",
                    {
                      type: "button",
                      className: `gallery-thumb ${activeGalleryIndex === thumbIndex ? "is-active" : ""}`,
                      "aria-label": `显示第 ${thumbIndex + 1} 张`,
                      key: src,
                      onClick: () => setActiveGalleryIndex(thumbIndex),
                    },
                    h("img", { src, alt: `${activeGallery.title} 缩略图 ${thumbIndex + 1}` }),
                  ),
                ),
              ),
              h(
                "div",
                { className: "video-lightbox-meta" },
                h("span", null, `${activeGallery.mediaType} · ${activeGallery.type} · ${activeGallery.year}`),
                h("h3", null, activeGallery.title),
              ),
            ),
          )
        : null,
    ),
  );
}

function Strengths() {
  return h(
    "section",
    { className: "strengths section-band motion-section", id: "strengths" },
    h(
      "div",
      { className: "shell" },
      h(SectionTitle, {
        eyebrow: "Strengths",
        title: "从概念判断到商业交付，围绕视觉质量和节奏建立方法。",
      }),
      h(
        "div",
        { className: "strength-grid" },
        strengths.map((item, index) =>
          h(
            "article",
            { className: "strength-card motion-card", key: item.title, style: { "--motion-delay": 1 + index } },
            h("div", { className: "strength-index" }, `0${index + 1}`),
            h(Sparkles, { size: 21, strokeWidth: 1.6 }),
            h("h3", null, item.title),
            h("p", null, item.body),
          ),
        ),
      ),
    ),
  );
}

function ContactFinale() {
  const [copied, setCopied] = React.useState(false);

  const copyWechat = async (event) => {
    event.preventDefault();

    try {
      await navigator.clipboard.writeText(contacts.wechat);
          } catch {
            const input = document.createElement("textarea");
            input.value = contacts.wechat;
            input.setAttribute("readonly", "");
            input.style.position = "fixed";
            input.style.opacity = "0";
            document.body.appendChild(input);
            input.focus();
            input.select();
            input.setSelectionRange(0, contacts.wechat.length);
            document.execCommand("copy");
            document.body.removeChild(input);
          }

    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  return h(
    "section",
    { className: "contact-finale motion-section", id: "contact" },
    h(
      "div",
      { className: "shell contact-grid" },
      h(
        "div",
        { className: "contact-copy" },
        h("span", { className: "eyebrow" }, "Contact"),
        h("h2", null, "让下一个产品视觉更有重量。"),
        h(
          "p",
          { className: "motion-copy", style: { "--motion-delay": 1 } },
          "WeChat is the fastest way to start a conversation. Email and Behance are open for project briefs, collaborations and full case review.",
        ),
      ),
      h(
        "div",
        { className: "contact-panel motion-card", style: { "--motion-delay": 2 } },
        h("span", { className: "panel-label" }, "Direct Contact"),
        h("strong", null, contacts.wechat),
        h(
          "div",
          { className: "contact-list" },
          h(
            "a",
            {
              className: "contact-channel",
              href: "#copy-wechat",
              onClick: copyWechat,
              "aria-label": `复制微信号 ${contacts.wechat}`,
            },
            h("span", { className: "contact-icon" }, h(MessageCircle, { size: 21, strokeWidth: 1.9 })),
            h("span", null, "WeChat"),
          ),
          h(
            "a",
            { className: "contact-channel", href: `mailto:${contacts.email}` },
            h("span", { className: "contact-icon" }, h(Mail, { size: 21, strokeWidth: 1.9 })),
            h("span", null, contacts.email),
          ),
          h(
            "a",
            { className: "contact-channel contact-behance", href: contacts.behance, target: "_blank", rel: "noreferrer" },
            h("span", { className: "contact-icon" }, h(ExternalLink, { size: 21, strokeWidth: 1.9 })),
            h("span", null, "Behance"),
          ),
        ),
      ),
    ),
  );
}

export default function App() {
  const [introDone, setIntroDone] = React.useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  useScrollRevealMotion();

  React.useEffect(() => {
    document.querySelectorAll(".top-nav a").forEach((link) => {
      const translated = navTranslations[link.textContent.trim()];
      if (translated) {
        link.textContent = translated;
      }
    });

    const handleHashChange = () => {
      if (!window.location.hash) {
        return;
      }

      navigateToSection(window.location.hash);
    };

    window.addEventListener("hashchange", handleHashChange);

    if (!window.location.hash) {
      return () => {
        window.removeEventListener("hashchange", handleHashChange);
      };
    }

    window.requestAnimationFrame(() => {
      navigateToSection(window.location.hash);
    });

    return () => {
      window.removeEventListener("hashchange", handleHashChange);
    };
  }, []);

  return h(
    React.Fragment,
    null,
    h(IntroOverlay, { onComplete: () => setIntroDone(true) }),
    h(Header),
    h(SideRail),
    h(Hero, { isVideoActive: introDone }),
    h("main", null, h(Experience), h(Projects), h(Strengths), h(ContactFinale)),
  );
}
