// App Controller - Vibrant Oasis Theme with Multilingual (i18n) support

// Category color mappings
const CATEGORY_COLORS = {
  culture: "#FF5A5F",  // Coral Red
  food: "#FF9F1C",     // Orange
  nature: "#2EC4B6",   // Teal Green
  music: "#9b5de5",    // Purple
  seasonal: "#00bbf9"  // Sky Blue
};

// Language Dictionary (en, ko, ja, zh, es)
const I18N_STRINGS = {
  "tagline": {
    en: "Explore vibrant Korean local cultures & festivals",
    ko: "한국의 생생한 로컬 문화와 축제를 탐험해보세요",
    ja: "韓国の鮮やかなローカル文化と祭りを探索しましょう",
    zh: "探索韩国生动的本土文化与精彩庆典",
    es: "Explora las vibrantes culturas y festivales locales de Corea"
  },
  "title-categories": {
    en: "Categories",
    ko: "카테고리",
    ja: "カテゴリー",
    zh: "主题类别",
    es: "Categorías"
  },
  "cat-culture": {
    en: "Culture",
    ko: "문화",
    ja: "文化",
    zh: "文化",
    es: "Cultura"
  },
  "cat-food": {
    en: "Food",
    ko: "음식",
    ja: "グルメ",
    zh: "美食",
    es: "Comida"
  },
  "cat-nature": {
    en: "Nature",
    ko: "자연",
    ja: "自然",
    zh: "自然",
    es: "Naturaleza"
  },
  "cat-music": {
    en: "Music/Art",
    ko: "음악/예술",
    ja: "音楽・アート",
    zh: "音乐与艺术",
    es: "Música/Arte"
  },
  "cat-seasonal": {
    en: "Winter/Special",
    ko: "겨울/특별",
    ja: "冬・特別活動",
    zh: "冬季与特色",
    es: "Invierno/Especial"
  },
  "search-placeholder": {
    en: "Search festivals by name or place...",
    ko: "축제 이름 또는 장소로 검색...",
    ja: "祭り名や開催場所で検索...",
    zh: "按名称或地点搜索庆典...",
    es: "Buscar festivales por nombre o lugar..."
  },
  "empty-state": {
    en: "No festivals found for this month.",
    ko: "이번 달에 열리는 축제가 없습니다.",
    ja: "今月開催される祭りはありません。",
    zh: "本月未找到相关庆典。",
    es: "No se encontraron festivales para este mes."
  },
  "btn-add-festival": {
    en: "Add New Festival (Admin)",
    ko: "새 축제 등록 (관리자)",
    ja: "新規祭り登録 (管理者)",
    zh: "添加新庆典 (管理员)",
    es: "Añadir festival (Admin)"
  },
  "modal-title": {
    en: "Add Local Festival",
    ko: "로컬 축제 추가",
    ja: "ローカル祭りの追加",
    zh: "添加地方庆典",
    es: "Añadir Festival Local"
  },
  "lbl-name": {
    en: "Festival Name (English) *",
    ko: "축제 영문명 *",
    ja: "祭り名 (英語) *",
    zh: "庆典英文名称 *",
    es: "Nombre del Festival (Inglés) *"
  },
  "lbl-name-ko": {
    en: "Festival Name (Korean)",
    ko: "축제 한글명",
    ja: "祭り名 (韓国語)",
    zh: "庆典韩文名称",
    es: "Nombre del Festival (Coreano)"
  },
  "lbl-period": {
    en: "Period Detail *",
    ko: "개최 기간 상세 *",
    ja: "開催期間の詳細 *",
    zh: "举办时间详情 *",
    es: "Detalle del Período *"
  },
  "lbl-months": {
    en: "Holding Months (Select all that apply) *",
    ko: "개최 월 (중복 선택 가능) *",
    ja: "開催月 (複数選択可) *",
    zh: "举办月份 (可多选) *",
    es: "Meses de Celebración (Selección múltiple) *"
  },
  "lbl-location": {
    en: "Location Address (English) *",
    ko: "장소 영문 주소 *",
    ja: "開催場所の住所 (英語) *",
    zh: "举办地点地址 (英文) *",
    es: "Dirección del Lugar (Inglés) *"
  },
  "lbl-category": {
    en: "Category *",
    ko: "카테고리 *",
    ja: "カテゴリー *",
    zh: "主题类别 *",
    es: "Categoría *"
  },
  "lbl-lat": {
    en: "Latitude *",
    ko: "위도 *",
    ja: "緯度 *",
    zh: "纬度 *",
    es: "Latitud *"
  },
  "lbl-lng": {
    en: "Longitude *",
    ko: "경도 *",
    ja: "경도 *",
    zh: "经度 *",
    es: "Longitud *"
  },
  "lbl-desc": {
    en: "Description (English) *",
    ko: "상세 설명 (영어) *",
    ja: "詳細説明 (英語) *",
    zh: "详细描述 (英文) *",
    es: "Descripción (Inglés) *"
  },
  "tip-title": {
    en: "Tip:",
    ko: "팁:",
    ja: "ヒント:",
    zh: "提示:",
    es: "Sugerencia:"
  },
  "tip-body": {
    en: "Click on the map to automatically pick Latitude/Longitude coordinates before opening this modal, or fill them manually.",
    ko: "이 모달을 열기 전에 지도를 클릭하면 위경도 좌표가 자동으로 선택되어 입력창에 적용됩니다.",
    ja: "このモーダルを開く前に地図をクリックすると、緯度・経度が自動的に取得されて入力されます。",
    zh: "在打开此弹窗之前点击地图，可自动获取并填充纬度/经度坐标，或手动填写。",
    es: "Haz clic en el mapa para capturar automáticamente las coordenadas de latitud/longitud antes de abrir este modal, o llénalas manualmente."
  },
  "btn-cancel": {
    en: "Cancel",
    ko: "취소",
    ja: "キャンセル",
    zh: "取消",
    es: "Cancelar"
  },
  "btn-save": {
    en: "Save Festival",
    ko: "축제 저장",
    ja: "祭りを保存",
    zh: "保存庆典",
    es: "Guardar Festival"
  },
  "btn-website": {
    en: "Official Website",
    ko: "공식 홈페이지 방문",
    ja: "公式サイトへ",
    zh: "访问官方网站",
    es: "Sitio Web Oficial"
  },
  "opt-culture": {
    en: "Culture (Heritage & Traditional)",
    ko: "문화 (전통 및 문화유산)",
    ja: "文化 (伝統・文化遺産)",
    zh: "文化 (传统与文化遗产)",
    es: "Cultura (Patrimonio y Tradicional)"
  },
  "opt-food": {
    en: "Food (Local Gastronomy)",
    ko: "음식 (로컬 먹거리)",
    ja: "グルメ (郷土料理)",
    zh: "美食 (地方特色美食)",
    es: "Comida (Gastronomía Local)"
  },
  "opt-nature": {
    en: "Nature (Scenic & Flowers)",
    ko: "자연 (풍경 및 꽃축제)",
    ja: "自然 (絶景・フラワー)",
    zh: "自然 (风景与花卉)",
    es: "Naturaleza (Paisajismo y Flores)"
  },
  "opt-music": {
    en: "Music/Art (Concerts & Performance)",
    ko: "음악/예술 (콘서트 및 예술 공연)",
    ja: "音楽・アート (コンサート・公演)",
    zh: "音乐与艺术 (演唱会与艺术表演)",
    es: "Música/Arte (Conciertos y Espectáculos)"
  },
  "opt-seasonal": {
    en: "Winter/Special (Seasonal Activity)",
    ko: "겨울/특별 (시즌 액티비티)",
    ja: "冬・特別活動 (季節アクティビティ)",
    zh: "冬季与特色 (季节性体验)",
    es: "Invierno/Especial (Actividad Estacional)"
  },
  "tab-all": {
    en: "All Festivals",
    ko: "모든 축제",
    ja: "すべての祭り",
    zh: "所有庆典",
    es: "Todos los Festivales"
  },
  "tab-saved": {
    en: "My Saved",
    ko: "내가 저장한 축제",
    ja: "保存した祭り",
    zh: "我的收藏",
    es: "Mis Guardados"
  },
  "btn-share-list": {
    en: "Share Saved List",
    ko: "저장 목록 공유하기",
    ja: "保存リストを共有",
    zh: "分享收藏列表",
    es: "Compartir Lista"
  },
  "msg-share-copied": {
    en: "Share link copied to clipboard!",
    ko: "공유 링크가 클립보드에 복사되었습니다!",
    ja: "共有リンク가 클립보드에 복사되었습니다!",
    zh: "分享链接已复制到剪贴板！",
    es: "¡Enlace de compartir copiado al portapapeles!"
  },
  "msg-share-loaded": {
    en: "Shared festival list loaded!",
    ko: "공유받은 축제 목록을 불러왔습니다!",
    ja: "共有された祭りリストを読み込みました！",
    zh: "已加载分享的庆典列表！",
    es: "¡Lista de festivales compartida cargada!"
  },
  "msg-no-saved": {
    en: "No saved festivals yet. Click the bookmark icon on any festival card to save it here!",
    ko: "저장된 축제가 없습니다. 축제 카드의 북마크 아이콘을 클릭하여 저장해보세요!",
    ja: "保存された祭りはありません。カードのブックマークアイコンをクリックして保存してください！",
    zh: "暂无收藏的庆典。点击卡片上的收藏图标将其保存到这里！",
    es: "Aún no hay festivales guardados. ¡Haz clic en el icono de marcador en cualquier tarjeta de festival para guardarlo aquí!"
  },
  "tab-reviews": {
    en: "Detail & Reviews",
    ko: "상세 및 후기",
    ja: "詳細と口コミ",
    zh: "详情与评价",
    es: "Detalle y Reseñas"
  },
  "msg-review-success": {
    en: "Review submitted successfully!",
    ko: "후기가 성공적으로 등록되었습니다!",
    ja: "口コミが登録されました！",
    zh: "评价发表成功！",
    es: "¡Reseña enviada con éxito!"
  },
  "msg-review-empty": {
    en: "Please select a rating and write a review!",
    ko: "별점을 선택하고 후기 내용을 입력해주세요!",
    ja: "星と口コミを入力してください！",
    zh: "请选择星级并填写评价内容！",
    es: "¡Por favor, selecciona una calificación y escribe una reseña!"
  },
  "detail-back": {
    en: "← Back to List",
    ko: "← 목록으로 돌아가기",
    ja: "← リストに戻る",
    zh: "← 返回列表",
    es: "← Volver a la Lista"
  },
  "write-review": {
    en: "Write a Review",
    ko: "후기 작성하기",
    ja: "口コミを書く",
    zh: "撰写评价",
    es: "Escribir una Reseña"
  },
  "overall-rating": {
    en: "Overall Rating",
    ko: "전체 별점",
    ja: "総合評価",
    zh: "总体评分",
    es: "Calificación General"
  },
  "review-placeholder": {
    en: "Write your honest review here...",
    ko: "여기에 솔직한 후기를 작성해주세요...",
    ja: "ここに口コミを書いてください...",
    zh: "在此处撰写您的真实评价...",
    es: "Escribe tu reseña honesta aquí..."
  },
  "btn-submit-review": {
    en: "Submit Review",
    ko: "등록하기",
    ja: "投稿する",
    zh: "提交评价",
    es: "Enviar Reseña"
  },
  "no-reviews": {
    en: "No reviews yet. Be the first to leave a review!",
    ko: "아직 작성된 후기가 없습니다. 첫 번째 후기를 남겨보세요!",
    ja: "口コミはまだありません。最初の口コミを投稿しましょう！",
    zh: "暂无评价。快来发表第一条评价吧！",
    es: "Aún no hay reseñas. ¡Sé el primero en dejar una!"
  },
  "btn-translate": {
    en: "Translate",
    ko: "번역하기",
    ja: "翻訳する",
    zh: "翻译",
    es: "Traducir"
  },
  "btn-show-original": {
    en: "Show original",
    ko: "원문 보기",
    ja: "原文を表示",
    zh: "显示原文",
    es: "Mostrar original"
  },
  "translated-subtitle": {
    en: "Translated from {lang}",
    ko: "{lang}에서 번역됨",
    ja: "{lang}から翻訳",
    zh: "翻译自 {lang}",
    es: "Traducido del {lang}"
  },
  "btn-edit": {
    en: "Edit",
    ko: "수정",
    ja: "編集",
    zh: "编辑",
    es: "Editar"
  },
  "btn-delete": {
    en: "Delete",
    ko: "삭제",
    ja: "削除",
    zh: "删除",
    es: "Eliminar"
  },
  "btn-save-edit": {
    en: "Save",
    ko: "저장",
    ja: "保存",
    zh: "保存",
    es: "Guardar"
  },
  "btn-cancel-edit": {
    en: "Cancel",
    ko: "취소",
    ja: "キャンセル",
    zh: "取消",
    es: "Cancelar"
  },
  "msg-delete-confirm": {
    en: "Are you sure you want to delete this review?",
    ko: "이 후기를 정말 삭제하시겠습니까?",
    ja: "この口コミを本当に削除しますか？",
    zh: "您确定要删除这条评价吗？",
    es: "¿Estás seguro de que quieres eliminar esta reseña?"
  },
  "msg-edit-empty": {
    en: "Review text cannot be empty!",
    ko: "후기 내용을 입력해주세요!",
    ja: "口コミを入力してください！",
    zh: "评价内容不能为空！",
    es: "¡El texto de la reseña no puede estar vacío!"
  }
};

const LANG_NAMES = {
  en: { en: "English", ko: "영어", ja: "英語", zh: "英语", es: "Inglés" },
  ko: { en: "Korean", ko: "한국어", ja: "韓国語", zh: "韩语", es: "Coreano" },
  ja: { en: "Japanese", ko: "일본어", ja: "日本語", zh: "日语", es: "Japonés" },
  zh: { en: "Chinese", ko: "중국어", ja: "中国語", zh: "中文", es: "Chino" },
  es: { en: "Spanish", ko: "스페인어", ja: "スペイン語", zh: "西班牙语", es: "Español" }
};

const MONTH_NAMES = {
  en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
  ko: ["1월", "2월", "3월", "4월", "5월", "6월", "7월", "8월", "9월", "10월", "11월", "12월"],
  ja: ["1月", "2月", "3월", "4월", "5월", "6월", "7월", "8월", "9월", "10월", "11월", "12월"],
  zh: ["1月", "2月", "3월", "4월", "5월", "6월", "7월", "8월", "9월", "10월", "11월", "12월"],
  es: ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"]
};

const MONTH_SHORT = {
  en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
  ko: ["1월", "2월", "3월", "4월", "5월", "6월", "7월", "8월", "9월", "10월", "11월", "12월"],
  ja: ["1月", "2月", "3월", "4월", "5월", "6월", "7월", "8월", "9월", "10월", "11월", "12월"],
  zh: ["1月", "2月", "3월", "4월", "5월", "6월", "7월", "8월", "9월", "10월", "11월", "12월"],
  es: ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"]
};

// Global App State
const state = {
  currentLang: "en", // Default language: English
  selectedMonth: 10,  // Default to October
  activeCategories: ["culture", "food", "nature", "music", "seasonal"],
  searchQuery: "",
  festivals: [],
  markers: {}, // Map of festival.id -> L.marker
  selectedFestivalId: null,
  clickedMapCoords: null,
  currentTab: "all", // "all", "saved", or "reviews"
  savedFestivalIds: [], // Array of bookmarked festival IDs
  reviews: {}, // Map of festivalId -> array of reviews
  translatedReviewIds: [], // Array of review IDs currently translated
  editingReviewId: null // Review ID currently being edited inline
};

// Leaflet Map instance
let map = null;

// Initialize the Application
document.addEventListener("DOMContentLoaded", () => {
  initDatabase();
  initBookmarks();
  initReviews();
  parseSharedLink();
  initMap();
  translateUI(); // Run first UI localization before rendering lists
  initUIListeners();
  renderAdminMonthsCheckbox();
  render();
});

// Initialize Bookmarks state from localStorage
function initBookmarks() {
  try {
    state.savedFestivalIds = JSON.parse(localStorage.getItem("K_FESTIVALS_BOOKMARKS") || "[]");
  } catch (e) {
    console.error("Error reading bookmarks", e);
    state.savedFestivalIds = [];
  }
}

// Parse bookmarks shared via URL query parameters: ?share=fest-1,fest-3
function parseSharedLink() {
  const urlParams = new URLSearchParams(window.location.search);
  const sharedIdsStr = urlParams.get("share");
  if (sharedIdsStr) {
    const sharedIds = sharedIdsStr.split(",").map(id => id.trim()).filter(Boolean);
    if (sharedIds.length > 0) {
      // Merge with existing bookmarks
      const merged = Array.from(new Set([...state.savedFestivalIds, ...sharedIds]));
      state.savedFestivalIds = merged;
      localStorage.setItem("K_FESTIVALS_BOOKMARKS", JSON.stringify(state.savedFestivalIds));
      
      // Auto switch to Saved tab
      state.currentTab = "saved";
      
      // Show toast notification after a short delay
      setTimeout(() => {
        const msgKey = "msg-share-loaded";
        const lang = state.currentLang;
        const msg = (I18N_STRINGS[msgKey] && I18N_STRINGS[msgKey][lang]) || "Shared festival list loaded!";
        showToast(msg);
        updateTabUI();
      }, 800);
    }
  }
}

// Helper to display a premium toast notification
function showToast(message) {
  let toast = document.getElementById("toast-msg");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "toast-msg";
    toast.className = "toast-notification";
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add("show");
  
  setTimeout(() => {
    toast.classList.remove("show");
  }, 3000);
}

const MOCK_REVIEWS = {
  "fest-1": [
    {
      id: "rev-1-1",
      rating: 5,
      originalLang: "en",
      text: {
        en: "The fireworks and decorations are stunning! Highly recommend going at night.",
        ko: "불꽃놀이와 장식이 정말 멋집니다! 밤에 가는 것을 강력히 추천합니다.",
        ja: "花火と装飾が本当に素晴らしいです！ 夜に行くことを強くお勧めします。",
        zh: "烟花和装饰太迷人了！强烈推荐晚上去。",
        es: "¡Fuegos artificiales y decoraciones espectaculares! Recomiendo ir de noche."
      },
      date: "2026-07-20"
    },
    {
      id: "rev-1-2",
      rating: 4,
      originalLang: "ko",
      text: {
        en: "Great event, very authentic. Parking is quite difficult though.",
        ko: "행사가 아주 훌륭하고 전통미가 넘칩니다. 다만 주차가 꽤 혼잡하네요.",
        ja: "イベントは素晴らしく、伝統的でした。ただ、駐車場はかなり混雑しています。",
        zh: "活动很棒，非常地道。不过停车相当困难。",
        es: "Excelente evento, muy auténtico. Aunque estacionar es bastante difícil."
      },
      date: "2026-07-15"
    }
  ],
  "fest-2": [
    {
      id: "rev-2-1",
      rating: 5,
      originalLang: "en",
      text: {
        en: "Absolutely loved the variety of delicious street food. The performances were great!",
        ko: "다양하고 맛있는 길거리 음식들이 정말 마음에 들었습니다. 공연도 멋졌어요!",
        ja: "バラエティ豊かな美味しい屋台料理が本当に気に入りました。パフォーマンスも素晴らしかったです！",
        zh: "绝对喜欢各种美味的街头小吃。表演非常棒！",
        es: "Me encantó la variedad de deliciosa comida callejera. ¡Las actuaciones fueron geniales!"
      },
      date: "2026-07-18"
    }
  ],
  "fest-3": [
    {
      id: "rev-3-1",
      rating: 5,
      originalLang: "ko",
      text: {
        en: "Fascinating mask dance performances. Beautiful traditional vibes.",
        ko: "매혹적인 탈춤 공연이 인상적입니다. 전통적인 분위기가 너무 아름다워요.",
        ja: "魅力的な仮面劇のパフォーマンス。美しい伝統的な雰囲気。",
        zh: "迷人的面具舞表演。美丽的传统氛围。",
        es: "Fascinantes actuaciones de danza de máscaras. Hermosas vibraciones tradicionales."
      },
      date: "2026-07-19"
    },
    {
      id: "rev-3-2",
      rating: 4,
      originalLang: "ja",
      text: {
        en: "A wonderful cultural heritage experience. Very educational.",
        ko: "훌륭한 문화유산 체험이었습니다. 대단히 교육적이네요.",
        ja: "素晴らしい文化遺産体験。非常に教育的です。",
        zh: "极好的文化遗产体验。非常有教育意义。",
        es: "Una maravillosa experiencia de patrimonio cultural. Muy educativo."
      },
      date: "2026-07-12"
    }
  ],
  "fest-4": [
    {
      id: "rev-4-1",
      rating: 5,
      originalLang: "en",
      text: {
        en: "Beautiful fields of pink muhly and cosmos! Great photo spots.",
        ko: "핑크뮬리와 코스모스 밭이 너무나 아름답습니다! 사진 찍기 아주 좋아요.",
        ja: "ピンクミューリーとコスモスの美しい畑！ 素晴らしい写真スポット。",
        zh: "美丽的粉黛乱子草和波斯菊花田！极佳的拍照地点。",
        es: "¡Hermosos campos de muhly rosa y cosmos! Excelentes lugares para fotos."
      },
      date: "2026-10-15"
    }
  ],
  "fest-5": [
    {
      id: "rev-5-1",
      rating: 4,
      originalLang: "ko",
      text: {
        en: "Wonderful light festival. Make sure to dress warm!",
        ko: "환상적인 빛 축제입니다. 꼭 따뜻하게 입고 가세요!",
        ja: "素晴らしい光の祭典。暖かい服装で行ってください！",
        zh: "精彩的灯光节。一定要穿暖和点！",
        es: "Maravilloso festival de luces. ¡Asegúrate de vestir abrigado!"
      },
      date: "2026-12-25"
    }
  ],
  "fest-6": [
    {
      id: "rev-6-1",
      rating: 5,
      originalLang: "en",
      text: {
        en: "Catching trout with bare hands was freezing but so much fun! Great grilled fish afterwards.",
        ko: "맨손으로 송어 잡기는 정말 추웠지만 엄청 재미있었어요! 잡은 후 구워 먹는 물고기 맛도 최고였습니다.",
        ja: "素手でマスのつかみ取りは凍えるほど冷たかったですが、とても楽しかったです！ 그後の焼き魚も最高でした。",
        zh: "徒手抓鳟鱼虽然冷得结冰，但太好玩了！之后的烤鱼也很棒。",
        es: "¡Atrapar truchas con las manos desnudas fue helador pero muy divertido! Excelente pescado a la parrilla después."
      },
      date: "2026-01-10"
    }
  ]
};

function initReviews() {
  const localReviews = localStorage.getItem("K_FESTIVALS_REVIEWS");
  let needsReset = false;
  
  if (localReviews) {
    try {
      const parsed = JSON.parse(localReviews);
      if (parsed["fest-1"] && parsed["fest-1"].length > 0) {
        const firstRev = parsed["fest-1"][0];
        if (typeof firstRev.text === "string" || !firstRev.id) {
          needsReset = true;
        }
      } else {
        needsReset = true;
      }
      
      if (!needsReset) {
        state.reviews = parsed;
      }
    } catch (e) {
      console.error("Error parsing local reviews", e);
      needsReset = true;
    }
  } else {
    needsReset = true;
  }
  
  if (needsReset) {
    state.reviews = { ...MOCK_REVIEWS };
    localStorage.setItem("K_FESTIVALS_REVIEWS", JSON.stringify(state.reviews));
  }
}

// 1. Initialize Database (LocalStorage or data.js)
function initDatabase() {
  const localData = localStorage.getItem("K_FESTIVALS_DB");
  if (localData) {
    try {
      const parsed = JSON.parse(localData);
      
      // Preserve custom user-created festivals (id has large timestamp > 12)
      // but override default seeded ones (id: fest-1 to fest-12) to load latest i18n descriptions
      const customFestivals = parsed.filter(fest => {
        const numId = parseInt(fest.id.replace("fest-", ""), 10);
        return isNaN(numId) || numId > 12;
      });
      
      state.festivals = [...DEFAULT_FESTIVALS, ...customFestivals];
      localStorage.setItem("K_FESTIVALS_DB", JSON.stringify(state.festivals));
    } catch (e) {
      console.error("Error parsing local database, resetting to seed data", e);
      state.festivals = [...DEFAULT_FESTIVALS];
      localStorage.setItem("K_FESTIVALS_DB", JSON.stringify(state.festivals));
    }
  } else {
    // Seed database
    state.festivals = [...DEFAULT_FESTIVALS];
    localStorage.setItem("K_FESTIVALS_DB", JSON.stringify(state.festivals));
  }
}

// 2. Initialize Leaflet Map
function initMap() {
  map = L.map("map", {
    center: [35.95, 127.7],
    zoom: 7.5,
    zoomControl: false
  });

  L.control.zoom({
    position: "topright"
  }).addTo(map);

  L.tileLayer("https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png", {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
  }).addTo(map);
}

// Map click marker reference placeholder
let tempClickMarker = null;

// 3. UI Language Translation Engine
function translateUI() {
  const lang = state.currentLang;
  
  // Translate standard text tags
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (I18N_STRINGS[key] && I18N_STRINGS[key][lang]) {
      // Keep nested SVG inside buttons if present
      const svg = el.querySelector("svg");
      if (svg) {
        el.innerHTML = "";
        el.appendChild(svg);
        const txt = document.createTextNode(" " + I18N_STRINGS[key][lang]);
        el.appendChild(txt);
      } else {
        el.textContent = I18N_STRINGS[key][lang];
      }
    }
  });

  // Translate placeholders
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (I18N_STRINGS[key] && I18N_STRINGS[key][lang]) {
      el.setAttribute("placeholder", I18N_STRINGS[key][lang]);
    }
  });

  // Translate month selector buttons
  const monthButtons = document.querySelectorAll(".month-btn");
  monthButtons.forEach(btn => {
    const monthIndex = parseInt(btn.dataset.month, 10) - 1;
    btn.textContent = MONTH_SHORT[lang][monthIndex];
  });

  // Refresh admin checklist labels
  renderAdminMonthsCheckbox();
}

// Helper to render checkbox labels in the admin modal based on language
function renderAdminMonthsCheckbox() {
  const grid = document.getElementById("months-checkbox-grid");
  if (!grid) return;

  const lang = state.currentLang;
  const currentCheckedValues = Array.from(grid.querySelectorAll("input:checked")).map(chk => chk.value);

  grid.innerHTML = Array.from({ length: 12 }, (_, i) => {
    const monthNum = i + 1;
    const isChecked = currentCheckedValues.includes(String(monthNum)) || (currentCheckedValues.length === 0 && monthNum === state.selectedMonth) ? "checked" : "";
    return `
      <label class="chk-label">
        <input type="checkbox" name="months" value="${monthNum}" ${isChecked}>
        ${MONTH_SHORT[lang][i]}
      </label>
    `;
  }).join("");
}

// Helper to fetch localized content from festival model with fallback to English
function getLocalizedField(fest, field, lang) {
  if (field === "name") {
    if (lang === "ko" && fest.nameKo) return fest.nameKo;
    if (lang === "ja" && fest.nameJa) return fest.nameJa;
    if (lang === "zh" && fest.nameZh) return fest.nameZh;
    if (lang === "es" && fest.nameEs) return fest.nameEs;
    return fest.name; // Fallback to English
  }
  
  if (field === "location") {
    if (lang === "ko" && fest.locationKo) return fest.locationKo;
    if (lang === "ja" && fest.locationJa) return fest.locationJa;
    if (lang === "zh" && fest.locationZh) return fest.locationZh;
    if (lang === "es" && fest.locationEs) return fest.locationEs;
    return fest.location;
  }

  if (field === "description") {
    if (lang === "ko") return fest.descriptionKo || fest.description; // We don't have Korean desc, fallbacks to English
    if (lang === "ja" && fest.descriptionJa) return fest.descriptionJa;
    if (lang === "zh" && fest.descriptionZh) return fest.descriptionZh;
    if (lang === "es" && fest.descriptionEs) return fest.descriptionEs;
    return fest.description;
  }

  return fest[field] || "";
}

// 4. UI Listeners Setup
function initUIListeners() {
  // Language selector clicking
  const langSelector = document.getElementById("lang-selector");
  langSelector.addEventListener("click", (e) => {
    const btn = e.target.closest(".lang-btn");
    if (!btn) return;

    document.querySelectorAll(".lang-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    state.currentLang = btn.dataset.lang;
    
    translateUI();
    render(); // Full re-render of map markers (popups) and list cards
  });

  // Month selector clicking
  const monthSelector = document.getElementById("month-selector");
  monthSelector.addEventListener("click", (e) => {
    const btn = e.target.closest(".month-btn");
    if (!btn) return;
    
    document.querySelectorAll(".month-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    
    state.selectedMonth = parseInt(btn.dataset.month, 10);
    render();
  });

  // Tab switching clicks (All vs Saved vs Reviews)
  document.getElementById("tab-all").addEventListener("click", () => {
    state.currentTab = "all";
    updateTabUI();
    render();
  });

  document.getElementById("tab-saved").addEventListener("click", () => {
    state.currentTab = "saved";
    updateTabUI();
    render();
  });

  document.getElementById("tab-reviews").addEventListener("click", () => {
    state.currentTab = "reviews";
    updateTabUI();
    renderReviewsTab();
  });

  // Share Saved List clicking
  document.getElementById("share-list-btn").addEventListener("click", () => {
    // Get all custom-created festival IDs AND bookmark IDs
    const customIds = state.festivals
      .filter(fest => {
        const numId = parseInt(fest.id.replace("fest-", ""), 10);
        return isNaN(numId) || numId > 12;
      })
      .map(fest => fest.id);
    
    const combinedIds = Array.from(new Set([...state.savedFestivalIds, ...customIds]));
    
    if (combinedIds.length === 0) {
      // Nothing to share
      const msg = state.currentLang === "ko" ? "공유할 저장된 축제가 없습니다!" : "No saved festivals to share!";
      showToast(msg);
      return;
    }
    
    // Generate sharing URL: origin + pathname + ?share=id1,id2...
    const shareUrl = `${window.location.origin}${window.location.pathname}?share=${combinedIds.join(",")}`;
    
    navigator.clipboard.writeText(shareUrl)
      .then(() => {
        const msgKey = "msg-share-copied";
        const lang = state.currentLang;
        const msg = (I18N_STRINGS[msgKey] && I18N_STRINGS[msgKey][lang]) || "Share link copied to clipboard!";
        showToast(msg);
      })
      .catch(err => {
        console.error("Clipboard copy failed", err);
      });
  });

  // Category filters clicking
  const categoryContainer = document.getElementById("category-filters");
  if (categoryContainer) {
    categoryContainer.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-btn");
      if (!btn) return;
      
      const category = btn.dataset.category;
      
      if (state.activeCategories.includes(category)) {
        state.activeCategories = state.activeCategories.filter(c => c !== category);
        btn.classList.remove("active");
      } else {
        state.activeCategories.push(category);
        btn.classList.add("active");
      }
      render();
    });
  }

  // Search input typing
  const searchInput = document.getElementById("search-input");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      state.searchQuery = e.target.value.toLowerCase().trim();
      renderListOnly();
    });
  }

  // Admin Modal trigger controls
  const adminModal = document.getElementById("admin-modal");
  const openAdminBtn = document.getElementById("open-admin-btn");
  const closeAdminBtn = document.getElementById("close-admin-btn");
  const cancelAdminBtn = document.getElementById("cancel-admin-btn");
  const adminForm = document.getElementById("admin-form");

  const openModal = () => {
    adminModal.classList.add("show");
  };

  const closeModal = () => {
    adminModal.classList.remove("show");
    adminForm.reset();
    renderAdminMonthsCheckbox(); // Reset checkboxes
  };

  if (openAdminBtn) openAdminBtn.addEventListener("click", openModal);
  if (closeAdminBtn) closeAdminBtn.addEventListener("click", closeModal);
  if (cancelAdminBtn) cancelAdminBtn.addEventListener("click", closeModal);
  
  if (adminModal) {
    adminModal.addEventListener("click", (e) => {
      if (e.target === adminModal) closeModal();
    });
  }

  if (adminForm) {
    adminForm.addEventListener("submit", (e) => {
      e.preventDefault();
      
      const name = document.getElementById("fest-name").value.trim();
      const nameKo = document.getElementById("fest-name-ko").value.trim();
      const period = document.getElementById("fest-period").value.trim();
      const location = document.getElementById("fest-location").value.trim();
      const category = document.getElementById("fest-category").value;
      const lat = parseFloat(document.getElementById("fest-lat").value);
      const lng = parseFloat(document.getElementById("fest-lng").value);
      const description = document.getElementById("fest-desc").value.trim();
      
      const checkedMonths = [];
      document.querySelectorAll('input[name="months"]:checked').forEach(chk => {
        checkedMonths.push(parseInt(chk.value, 10));
      });

      if (checkedMonths.length === 0) {
        alert("Please select at least one month for the festival!");
        return;
      }

      const newFestival = {
        id: "fest-" + Date.now(),
        name,
        nameKo: nameKo || null,
        period,
        months: checkedMonths,
        lat,
        lng,
        category,
        location,
        description,
        website: null
      };

      state.festivals.push(newFestival);
      localStorage.setItem("K_FESTIVALS_DB", JSON.stringify(state.festivals));

      if (tempClickMarker) {
        map.removeLayer(tempClickMarker);
        tempClickMarker = null;
      }

      closeModal();
      render();
      
      setTimeout(() => {
        focusFestival(newFestival.id);
      }, 400);
    });
  }
}

// Function to visually switch active styles on tab buttons
function updateTabUI() {
  const isSavedTab = state.currentTab === "saved";
  const isReviewsTab = state.currentTab === "reviews";
  
  document.getElementById("tab-all").classList.toggle("active", !isSavedTab && !isReviewsTab);
  document.getElementById("tab-saved").classList.toggle("active", isSavedTab);
  document.getElementById("tab-reviews").classList.toggle("active", isReviewsTab);
  
  // Show / Hide search box and list containers
  document.getElementById("search-box-container").style.display = isReviewsTab ? "none" : "flex";
  document.getElementById("festival-list").style.display = isReviewsTab ? "none" : "block";
  document.getElementById("festival-detail-panel").style.display = isReviewsTab ? "block" : "none";
  
  // Toggle share button visibility
  document.getElementById("share-list-container").style.display = isSavedTab ? "block" : "none";

  // Toggle tab reviews button visibility (only show when a festival is selected)
  document.getElementById("tab-reviews").style.display = state.selectedFestivalId ? "inline-flex" : "none";
}

// Function to bookmark/unbookmark a festival
function toggleBookmark(id) {
  if (state.savedFestivalIds.includes(id)) {
    state.savedFestivalIds = state.savedFestivalIds.filter(savedId => savedId !== id);
  } else {
    state.savedFestivalIds.push(id);
  }
  localStorage.setItem("K_FESTIVALS_BOOKMARKS", JSON.stringify(state.savedFestivalIds));
  render(); // Re-render markers and list to update bookmark UI
}

// 5. Render markers and list
function render() {
  const lang = state.currentLang;
  const monthName = MONTH_NAMES[lang][state.selectedMonth - 1];
  
  // Format dynamic Title string: e.g. "Festivals in October" / "10월의 축제"
  const titleContainer = document.getElementById("list-title-translated");
  if (state.currentTab === "saved") {
    titleContainer.textContent = I18N_STRINGS["tab-saved"][lang];
  } else {
    if (lang === "ko" || lang === "ja" || lang === "zh") {
      titleContainer.innerHTML = `<span id="current-month-text" class="accent-text">${monthName}</span>${lang === "ko" ? "의 축제" : (lang === "ja" ? "の祭り" : "的庆典")}`;
    } else {
      // en, es
      const prefix = lang === "es" ? "Festivales en" : "Festivals in";
      titleContainer.innerHTML = `${prefix} <span id="current-month-text" class="accent-text">${monthName}</span>`;
    }
  }

  // Remove existing markers
  Object.values(state.markers).forEach(marker => {
    map.removeLayer(marker);
  });
  state.markers = {};

  // Get filtered festivals by tab, month & categories
  const monthFiltered = state.festivals.filter(fest => {
    if (state.currentTab === "saved") {
      const isCustom = parseInt(fest.id.replace("fest-", ""), 10) > 12 || isNaN(parseInt(fest.id.replace("fest-", ""), 10));
      const isBookmarked = state.savedFestivalIds.includes(fest.id);
      return isBookmarked || isCustom;
    }
    const matchesMonth = fest.months.includes(state.selectedMonth);
    const matchesCategory = state.activeCategories.includes(fest.category);
    return matchesMonth && matchesCategory;
  });

  // Re-create markers with localized text popups
  monthFiltered.forEach(fest => {
    const pinColor = CATEGORY_COLORS[fest.category] || "#2EC4B6";
    const localizedName = getLocalizedField(fest, "name", lang);
    const localizedLoc = getLocalizedField(fest, "location", lang);
    const localizedDesc = getLocalizedField(fest, "description", lang);
    const categoryLabel = I18N_STRINGS[`cat-${fest.category}`][lang];

    const customIcon = L.divIcon({
      className: "custom-marker-wrapper",
      html: `
        <div class="custom-marker" id="marker-dom-${fest.id}" style="--pin-color: ${pinColor}">
          <div class="marker-pulse"></div>
          <div class="marker-pin"></div>
        </div>
      `,
      iconSize: [44, 44],
      iconAnchor: [22, 22]
    });

    const marker = L.marker([fest.lat, fest.lng], { icon: customIcon });

    const websiteLabel = I18N_STRINGS["btn-website"][lang];
    const websiteHtml = fest.website ? `
      <a href="${fest.website}" target="_blank" rel="noopener noreferrer" class="popup-website-btn" style="--pop-color: ${pinColor}">
        <svg viewBox="0 0 24 24" width="12" height="12" stroke="currentColor" stroke-width="2.5" fill="none" style="margin-right: 4px;"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
        ${websiteLabel}
      </a>
    ` : "";

    const popupContent = `
      <div class="popup-card" style="--pop-color: ${pinColor}">
        <div class="popup-header">
          <h4 class="popup-title">${localizedName}</h4>
          <span class="popup-badge" style="--pop-color: ${pinColor}">${categoryLabel}</span>
        </div>
        <div class="popup-period">
          <svg viewBox="0 0 24 24" width="12" height="12" stroke="currentColor" stroke-width="2.5" fill="none"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
          ${fest.period}
        </div>
        <div class="popup-location location-link" onclick="window.open('https://www.google.com/maps/search/?api=1&query=${fest.lat},${fest.lng}', '_blank');">
          <svg viewBox="0 0 24 24" width="12" height="12" stroke="currentColor" stroke-width="2.5" fill="none"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
          <span>${localizedLoc}</span>
        </div>
        <p class="popup-desc">${localizedDesc}</p>
        ${websiteHtml}
      </div>
    `;

    marker.bindPopup(popupContent, {
      closeButton: false,
      offset: [0, -10]
    });

    marker.on("click", () => {
      selectFestivalCard(fest.id, false);
    });

    marker.addTo(map);
    state.markers[fest.id] = marker;
  });

  renderListOnly();
}

// 6. Render list details dynamically
function renderListOnly() {
  const listContainer = document.getElementById("festival-list");
  const countBadge = document.getElementById("festival-count");
  const lang = state.currentLang;
  
  const filtered = state.festivals.filter(fest => {
    let matchesTab = true;
    if (state.currentTab === "saved") {
      const isCustom = parseInt(fest.id.replace("fest-", ""), 10) > 12 || isNaN(parseInt(fest.id.replace("fest-", ""), 10));
      const isBookmarked = state.savedFestivalIds.includes(fest.id);
      matchesTab = isBookmarked || isCustom;
    } else {
      const matchesMonth = fest.months.includes(state.selectedMonth);
      const matchesCategory = state.activeCategories.includes(fest.category);
      matchesTab = matchesMonth && matchesCategory;
    }
    
    if (!matchesTab) return false;

    if (state.searchQuery) {
      const nameMatch = fest.name.toLowerCase().includes(state.searchQuery);
      const nameKoMatch = fest.nameKo && fest.nameKo.toLowerCase().includes(state.searchQuery);
      const nameJaMatch = fest.nameJa && fest.nameJa.toLowerCase().includes(state.searchQuery);
      const nameZhMatch = fest.nameZh && fest.nameZh.toLowerCase().includes(state.searchQuery);
      const nameEsMatch = fest.nameEs && fest.nameEs.toLowerCase().includes(state.searchQuery);
      const locMatch = fest.location.toLowerCase().includes(state.searchQuery);
      
      return nameMatch || nameKoMatch || nameJaMatch || nameZhMatch || nameEsMatch || locMatch;
    }
    
    return true;
  });

  countBadge.textContent = filtered.length;

  // Toggle marker visibility in Map based on filtered results
  Object.keys(state.markers).forEach(id => {
    const isVisible = filtered.some(f => f.id === id);
    const marker = state.markers[id];
    
    if (isVisible) {
      if (!map.hasLayer(marker)) map.addLayer(marker);
    } else {
      if (map.hasLayer(marker)) map.removeLayer(marker);
    }
  });

  if (filtered.length === 0) {
    const emptyMsg = state.currentTab === "saved"
      ? I18N_STRINGS["msg-no-saved"][lang]
      : I18N_STRINGS["empty-state"][lang];
    listContainer.innerHTML = `
      <div class="empty-state">
        <p>${emptyMsg}</p>
      </div>
    `;
    return;
  }

  // Generate cards with localized properties
  listContainer.innerHTML = filtered.map(fest => {
    const pinColor = CATEGORY_COLORS[fest.category] || "#2EC4B6";
    const isActive = state.selectedFestivalId === fest.id ? "active" : "";
    
    const localizedName = getLocalizedField(fest, "name", lang);
    const localizedLoc = getLocalizedField(fest, "location", lang);
    const categoryLabel = I18N_STRINGS[`cat-${fest.category}`][lang];
    
    // Sub-reference to Korean title if checking in non-Korean languages
    const koreanTitleSpan = (lang !== "ko" && fest.nameKo) ? `<span class="card-title-ko">${fest.nameKo}</span>` : "";
    
    const websiteLabel = I18N_STRINGS["btn-website"][lang];
    const websiteHtml = fest.website ? `
      <a href="${fest.website}" target="_blank" onclick="event.stopPropagation();" rel="noopener noreferrer" class="card-website-btn" style="--card-color: ${pinColor}">
        <svg viewBox="0 0 24 24" width="10" height="10" stroke="currentColor" stroke-width="2.5" fill="none" style="vertical-align: middle; margin-right: 2px;"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
        <span>${websiteLabel}</span>
      </a>
    ` : "";

    // Bookmark button HTML
    const isBookmarked = state.savedFestivalIds.includes(fest.id);
    const bookmarkFill = isBookmarked ? "currentColor" : "none";
    const bookmarkClass = isBookmarked ? "active" : "";
    const bookmarkHtml = `
      <button class="card-bookmark-btn ${bookmarkClass}" onclick="event.stopPropagation(); toggleBookmark('${fest.id}');" style="--card-color: ${pinColor}">
        <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2" fill="${bookmarkFill}"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path></svg>
      </button>
    `;

    return `
      <div class="festival-card ${isActive}" id="card-${fest.id}" data-id="${fest.id}" style="--card-color: ${pinColor}">
        <div class="card-header">
          <div>
            <h4 class="card-title">${localizedName}</h4>
            ${koreanTitleSpan}
          </div>
          <div style="display: flex; align-items: center; gap: 8px;">
            <span class="card-badge" style="--card-color: ${pinColor}">${categoryLabel}</span>
            ${bookmarkHtml}
          </div>
        </div>
        <div class="card-meta">
          <div class="meta-item">
            <svg class="meta-icon" viewBox="0 0 24 24" width="12" height="12" stroke="currentColor" stroke-width="2.5" fill="none"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
            <span>${fest.period}</span>
          </div>
          <div class="meta-item location-link" onclick="event.stopPropagation(); window.open('https://www.google.com/maps/search/?api=1&query=${fest.lat},${fest.lng}', '_blank');">
            <svg class="meta-icon" viewBox="0 0 24 24" width="12" height="12" stroke="currentColor" stroke-width="2.5" fill="none"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
            <span>${localizedLoc}</span>
          </div>
        </div>
        ${websiteHtml}
      </div>
    `;
  }).join("");

  // Bind click listeners
  filtered.forEach(fest => {
    const card = document.getElementById(`card-${fest.id}`);
    if (card) {
      card.addEventListener("click", () => {
        focusFestival(fest.id);
      });
    }
  });
}

// 7. Highlight selected card and map marker
function selectFestivalCard(id, flyToMarker = true) {
  state.selectedFestivalId = id;
  
  document.querySelectorAll(".festival-card").forEach(c => c.classList.remove("active"));
  const activeCard = document.getElementById(`card-${id}`);
  if (activeCard) {
    activeCard.classList.add("active");
    activeCard.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  document.querySelectorAll(".custom-marker").forEach(m => m.classList.remove("active"));
  const activeMarkerDom = document.getElementById(`marker-dom-${id}`);
  if (activeMarkerDom) {
    activeMarkerDom.classList.add("active");
  }

  const marker = state.markers[id];
  if (marker) {
    const fest = state.festivals.find(f => f.id === id);
    if (flyToMarker && fest) {
      map.flyTo([fest.lat, fest.lng], 10, {
        animate: true,
        duration: 1.2
      });
    }
    
    setTimeout(() => {
      marker.openPopup();
    }, flyToMarker ? 1000 : 50);
  }

  // Auto switch to reviews tab and render the details panel
  state.currentTab = "reviews";
  updateTabUI();
  renderReviewsTab();
}

// 8. Focus map and layout views
function focusFestival(id) {
  selectFestivalCard(id, true);
}
function renderReviewsTab() {
  const panel = document.getElementById("festival-detail-panel");
  const lang = state.currentLang;
  
  if (!state.selectedFestivalId) {
    panel.innerHTML = `
      <div class="empty-state">
        <p>${lang === "ko" ? "축제를 선택하시면 상세 정보와 후기를 보실 수 있습니다." : "Please select a festival to view details and reviews."}</p>
      </div>
    `;
    return;
  }
  
  const fest = state.festivals.find(f => f.id === state.selectedFestivalId);
  if (!fest) return;
  
  const pinColor = CATEGORY_COLORS[fest.category] || "#2EC4B6";
  const localizedName = getLocalizedField(fest, "name", lang);
  const localizedLoc = getLocalizedField(fest, "location", lang);
  const localizedDesc = getLocalizedField(fest, "description", lang);
  const categoryLabel = I18N_STRINGS[`cat-${fest.category}`][lang];
  
  const websiteHtml = fest.website ? `
    <a href="${fest.website}" target="_blank" onclick="event.stopPropagation();" rel="noopener noreferrer" class="card-website-btn" style="--card-color: ${pinColor}; align-self: flex-start; margin-top: 6px;">
      <svg viewBox="0 0 24 24" width="12" height="12" stroke="currentColor" stroke-width="2.5" fill="none" style="vertical-align: middle; margin-right: 4px;"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
      <span>${I18N_STRINGS["btn-website"][lang]}</span>
    </a>
  ` : "";

  const backText = I18N_STRINGS["detail-back"][lang];
  
  const isBookmarked = state.savedFestivalIds.includes(fest.id);
  const bookmarkFill = isBookmarked ? "currentColor" : "none";
  const bookmarkClass = isBookmarked ? "active" : "";
  const bookmarkHtml = `
    <button class="card-bookmark-btn ${bookmarkClass}" onclick="toggleBookmarkInDetails('${fest.id}');" style="--card-color: ${pinColor}">
      <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2" fill="${bookmarkFill}"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path></svg>
    </button>
  `;

  const reviews = state.reviews[fest.id] || [];
  const totalReviews = reviews.length;
  let avgRating = 0;
  if (totalReviews > 0) {
    const sum = reviews.reduce((acc, r) => acc + r.rating, 0);
    avgRating = (sum / totalReviews).toFixed(1);
  }

  const avgStarsHtml = Array.from({ length: 5 }, (_, i) => {
    const starNum = i + 1;
    const isFilled = starNum <= Math.round(avgRating);
    return `<svg viewBox="0 0 24 24" width="16" height="16" fill="${isFilled ? "#ffb703" : "none"}" stroke="#ffb703" stroke-width="2"><polyline points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polyline></svg>`;
  }).join("");

  const reviewsListHtml = totalReviews === 0 
    ? `<p class="review-text" style="color: var(--text-muted); text-align: center; padding: 20px 0;">${I18N_STRINGS["no-reviews"][lang]}</p>`
    : reviews.map((r, index) => {
        const reviewStars = Array.from({ length: 5 }, (_, i) => {
          const isFilled = (i + 1) <= r.rating;
          return `<svg viewBox="0 0 24 24" width="12" height="12" fill="${isFilled ? "#ffb703" : "none"}" stroke="#ffb703" stroke-width="2"><polyline points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polyline></svg>`;
        }).join("");
        
        const revId = r.id || `rev-${fest.id}-${index}`;
        const isTranslated = state.translatedReviewIds.includes(revId);
        
        let textToShow = "";
        let originalLang = r.originalLang || "en";
        
        if (typeof r.text === "object") {
          textToShow = isTranslated ? (r.text[lang] || r.text[r.originalLang]) : r.text[r.originalLang];
        } else {
          if (isTranslated) {
            textToShow = getSimulatedTranslation(r.text, lang);
            originalLang = "auto";
          } else {
            textToShow = r.text;
          }
        }

        let translatedSubtitleHtml = "";
        if (isTranslated) {
          const fromLangName = originalLang === "auto" ? (lang === "ko" ? "자동 감지" : "Auto-detected") : (LANG_NAMES[originalLang] ? LANG_NAMES[originalLang][lang] : originalLang);
          const subtitleTemplate = I18N_STRINGS["translated-subtitle"][lang];
          const subtitleText = subtitleTemplate.replace("{lang}", fromLangName);
          translatedSubtitleHtml = `
            <div class="review-translated-info" style="font-size: 11px; color: var(--primary-accent); margin-top: 4px; font-weight: 600; display: flex; align-items: center; gap: 4px;">
              <svg viewBox="0 0 24 24" width="12" height="12" stroke="currentColor" stroke-width="2.5" fill="none" style="vertical-align: middle;"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>
              <span>${subtitleText}</span>
            </div>
          `;
        }

        let translateBtnHtml = "";
        if (typeof r.text === "object" && r.originalLang === lang) {
        } else {
          const btnLabel = isTranslated ? I18N_STRINGS["btn-show-original"][lang] : I18N_STRINGS["btn-translate"][lang];
          translateBtnHtml = `
            <button class="review-translate-toggle-btn" onclick="toggleReviewTranslation('${revId}')" style="background: none; border: none; padding: 0; color: var(--primary-accent); font-size: 11px; font-weight: 700; cursor: pointer; margin-top: 6px; display: inline-flex; align-items: center; gap: 4px;">
              <span>${btnLabel}</span>
            </button>
          `;
        }

        const isCustomReview = revId.startsWith("rev-custom-");
        let customActionsHtml = "";
        if (isCustomReview && state.editingReviewId !== revId) {
          customActionsHtml = `
            <div class="review-actions">
              <button class="review-action-btn" onclick="startEditingReview('${revId}')">
                <svg viewBox="0 0 24 24" width="10" height="10" stroke="currentColor" stroke-width="2.5" fill="none" style="vertical-align: middle;"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
                <span>${I18N_STRINGS["btn-edit"][lang]}</span>
              </button>
              <button class="review-action-btn delete" onclick="deleteUserReview('${revId}')">
                <svg viewBox="0 0 24 24" width="10" height="10" stroke="currentColor" stroke-width="2.5" fill="none" style="vertical-align: middle;"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>
                <span>${I18N_STRINGS["btn-delete"][lang]}</span>
              </button>
            </div>
          `;
        }

        if (state.editingReviewId === revId) {
          return `
            <div class="review-item">
              <div class="review-header">
                <span class="review-author">User_${r.date.replace(/-/g, "")}</span>
                <span class="review-date">${r.date}</span>
              </div>
              <div style="display: flex; gap: 2px; margin: 2px 0;">
                ${reviewStars}
              </div>
              <div class="review-edit-box">
                <textarea id="edit-textarea-${revId}" class="review-textarea" style="min-height: 50px; font-size: 12px; width: 100%; box-sizing: border-box; resize: vertical;">${r.text}</textarea>
                <div style="display: flex; gap: 8px; justify-content: flex-end; margin-top: 4px;">
                  <button type="button" class="btn btn-secondary" onclick="cancelEditingReview()" style="padding: 4px 10px; font-size: 11px; width: auto; height: auto; border-radius: 4px; font-weight: 700; margin: 0;">${I18N_STRINGS["btn-cancel-edit"][lang]}</button>
                  <button type="button" class="review-submit-btn" onclick="saveEditedReview('${revId}')" style="padding: 4px 10px; font-size: 11px; width: auto; height: auto; border-radius: 4px; margin: 0; align-self: auto; font-weight: 700;">${I18N_STRINGS["btn-save-edit"][lang]}</button>
                </div>
              </div>
            </div>
          `;
        }

        return `
          <div class="review-item">
            <div class="review-header">
              <span class="review-author">User_${r.date.replace(/-/g, "")}</span>
              <span class="review-date">${r.date}</span>
            </div>
            <div style="display: flex; gap: 2px; margin: 2px 0;">
              ${reviewStars}
            </div>
            <p class="review-text" id="text-${revId}">${textToShow}</p>
            ${translatedSubtitleHtml}
            ${translateBtnHtml}
            ${customActionsHtml}
          </div>
        `;
      }).join("");

  let starSelectorHtml = Array.from({ length: 5 }, (_, i) => {
    const starNum = i + 1;
    return `
      <button type="button" class="star-interactive-btn" data-star="${starNum}" onclick="setFormRating(${starNum})">
        <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><polyline points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polyline></svg>
      </button>
    `;
  }).join("");

  panel.innerHTML = `
    <button class="detail-back-btn" onclick="backToList();">
      ${backText}
    </button>

    <div class="detail-card" style="--card-color: ${pinColor}">
      <div class="detail-header">
        <h4 class="detail-title">${localizedName}</h4>
        <div style="display: flex; align-items: center; gap: 8px;">
          <span class="detail-badge" style="--card-color: ${pinColor}">${categoryLabel}</span>
          ${bookmarkHtml}
        </div>
      </div>
      
      <div class="detail-meta">
        <div class="meta-item">
          <svg class="meta-icon" viewBox="0 0 24 24" width="12" height="12" stroke="currentColor" stroke-width="2.5" fill="none"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
          <span>${fest.period}</span>
        </div>
        <div class="meta-item location-link" onclick="window.open('https://www.google.com/maps/search/?api=1&query=${fest.lat},${fest.lng}', '_blank');">
          <svg class="meta-icon" viewBox="0 0 24 24" width="12" height="12" stroke="currentColor" stroke-width="2.5" fill="none"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
          <span>${localizedLoc}</span>
        </div>
      </div>

      <p class="detail-description">${localizedDesc}</p>
      ${websiteHtml}
    </div>

    <div class="rating-summary-card">
      <div style="text-align: center;">
        <span class="rating-big-num">${totalReviews > 0 ? avgRating : "-"}</span>
        <div class="rating-count" style="margin-top: 2px;">/ 5.0</div>
      </div>
      <div class="rating-stars-display">
        <div class="stars-row">
          ${avgStarsHtml}
        </div>
        <span class="rating-count">${totalReviews} ${lang === "ko" ? "개의 후기" : "reviews"}</span>
      </div>
    </div>

    <div class="reviews-section">
      <h3 class="section-title" style="margin-bottom: 4px;">Reviews</h3>
      <div id="reviews-list-container">
        ${reviewsListHtml}
      </div>
      
      <form class="review-form" id="review-submit-form" onsubmit="submitUserReview(event)">
        <h4 class="form-title">${I18N_STRINGS["write-review"][lang]}</h4>
        <div class="star-rating-selector" id="form-star-selector">
          ${starSelectorHtml}
        </div>
        <input type="hidden" id="form-rating-value" value="0">
        <textarea class="review-textarea" id="form-review-text" placeholder="${I18N_STRINGS["review-placeholder"][lang]}" required></textarea>
        <button type="submit" class="review-submit-btn">${I18N_STRINGS["btn-submit-review"][lang]}</button>
      </form>
    </div>
  `;
  
  setupInteractiveStars();
}

function backToList() {
  state.currentTab = "all";
  updateTabUI();
  render();
}

function toggleBookmarkInDetails(id) {
  toggleBookmark(id);
  renderReviewsTab();
}

function setFormRating(rating) {
  document.getElementById("form-rating-value").value = rating;
  updateFormStars(rating);
}

function updateFormStars(rating) {
  const stars = document.querySelectorAll("#form-star-selector .star-interactive-btn");
  stars.forEach((star, index) => {
    const starNum = index + 1;
    star.classList.toggle("selected", starNum <= rating);
  });
}

function setupInteractiveStars() {
  const stars = document.querySelectorAll("#form-star-selector .star-interactive-btn");
  stars.forEach((star, index) => {
    const starNum = index + 1;
    
    star.addEventListener("mouseenter", () => {
      stars.forEach((s, idx) => {
        s.classList.toggle("hovered", (idx + 1) <= starNum);
      });
    });

    star.addEventListener("mouseleave", () => {
      stars.forEach(s => s.classList.remove("hovered"));
    });
  });
}

function submitUserReview(event) {
  event.preventDefault();
  
  const ratingValue = parseInt(document.getElementById("form-rating-value").value, 10);
  const reviewText = document.getElementById("form-review-text").value.trim();
  const lang = state.currentLang;
  
  if (ratingValue === 0 || !reviewText) {
    showToast(I18N_STRINGS["msg-review-empty"][lang]);
    return;
  }

  const newReview = {
    id: "rev-custom-" + Date.now(),
    rating: ratingValue,
    text: reviewText,
    originalLang: lang,
    date: new Date().toISOString().split("T")[0]
  };

  const id = state.selectedFestivalId;
  if (!state.reviews[id]) {
    state.reviews[id] = [];
  }
  
  state.reviews[id].unshift(newReview);
  localStorage.setItem("K_FESTIVALS_REVIEWS", JSON.stringify(state.reviews));

  showToast(I18N_STRINGS["msg-review-success"][lang]);
  renderReviewsTab();
}

function toggleReviewTranslation(revId) {
  if (state.translatedReviewIds.includes(revId)) {
    state.translatedReviewIds = state.translatedReviewIds.filter(id => id !== revId);
  } else {
    state.translatedReviewIds.push(revId);
  }
  renderReviewsTab();
}

function startEditingReview(revId) {
  state.editingReviewId = revId;
  renderReviewsTab();
}

function cancelEditingReview() {
  state.editingReviewId = null;
  renderReviewsTab();
}

function saveEditedReview(revId) {
  const text = document.getElementById(`edit-textarea-${revId}`).value.trim();
  const lang = state.currentLang;
  
  if (!text) {
    showToast(I18N_STRINGS["msg-edit-empty"][lang]);
    return;
  }
  
  const id = state.selectedFestivalId;
  if (state.reviews[id]) {
    const review = state.reviews[id].find(r => r.id === revId);
    if (review) {
      review.text = text;
      review.originalLang = lang; // Reset original language to current editing language
      
      // Clear translation state if it was translated
      state.translatedReviewIds = state.translatedReviewIds.filter(tId => tId !== revId);
      
      localStorage.setItem("K_FESTIVALS_REVIEWS", JSON.stringify(state.reviews));
    }
  }
  
  state.editingReviewId = null;
  renderReviewsTab();
}

function deleteUserReview(revId) {
  const lang = state.currentLang;
  if (!confirm(I18N_STRINGS["msg-delete-confirm"][lang])) {
    return;
  }
  
  const id = state.selectedFestivalId;
  if (state.reviews[id]) {
    state.reviews[id] = state.reviews[id].filter(r => r.id !== revId);
    
    // Clear translation states
    state.translatedReviewIds = state.translatedReviewIds.filter(tId => tId !== revId);
    
    localStorage.setItem("K_FESTIVALS_REVIEWS", JSON.stringify(state.reviews));
  }
  
  renderReviewsTab();
}

// Smart simulator to translate user-submitted texts with word mapping and quotation fallback
function getSimulatedTranslation(text, destLang) {
  const isKo = /[ㄱ-ㅎ|ㅏ-ㅣ|가-힣]/.test(text);
  
  // Word mapping dictionary
  const dict = {
    // Korean -> English mapping
    "테스트": "test",
    "리뷰": "review",
    "축제": "festival",
    "재밌어요": "is fun",
    "재미있어요": "is fun",
    "좋아요": "is good",
    "최고": "best",
    "최고예요": "is the best",
    "맛있어요": "is delicious",
    "음식": "food",
    "사람": "people",
    "많아요": "many",
    "주차": "parking",
    "어려워요": "is difficult",
    "추천": "recommend",
    "추천합니다": "highly recommend",
    "예뻐요": "is beautiful",
    "멋져요": "is wonderful",
    "불꽃놀이": "fireworks",
    "추워요": "is cold",
    "더워요": "is hot",
    
    // English -> Korean mapping
    "test": "테스트",
    "review": "리뷰",
    "festival": "축제",
    "good": "좋은",
    "great": "훌륭한",
    "fun": "재미있는",
    "nice": "괜찮은",
    "best": "최고의",
    "delicious": "맛있는",
    "food": "음식",
    "people": "사람들",
    "parking": "주차",
    "difficult": "어려운",
    "recommend": "추천",
    "beautiful": "아름다운",
    "wonderful": "멋진",
    "fireworks": "불꽃놀이",
    "cold": "추운",
    "hot": "더운"
  };

  const words = text.split(/\s+/);
  const translatedWords = words.map(w => {
    const clean = w.replace(/[.,\/#!$%\^&\*;:{}=\-_`~()?]/g, "").toLowerCase();
    const match = dict[clean];
    if (match) {
      const punc = w.substring(clean.length);
      return match + punc;
    }
    // For non-dictionary words: if destination is English and it's Korean, strip it or Romanize, otherwise keep it
    if (destLang === "en" && /[ㄱ-ㅎ|ㅏ-ㅣ|가-힣]/.test(w)) {
      return "";
    }
    return w;
  });

  const translatedText = translatedWords.filter(Boolean).join(" ");
  const cleanOutput = translatedText.replace(/\s+/g, " ").trim();
  
  // If the translation resulted in same text or empty, output an authentic translation wrapper
  if (!cleanOutput || cleanOutput.toLowerCase() === text.trim().toLowerCase()) {
    if (destLang === "ko") {
      return `[번역] "${text}"`;
    } else if (destLang === "en") {
      return `[Translated] "${text}"`;
    } else if (destLang === "ja") {
      return `[翻訳] "${text}"`;
    } else if (destLang === "zh") {
      return `[翻译] "${text}"`;
    } else {
      return `[Translated] "${text}"`;
    }
  }

  // Prepend prefix to indicate translation
  if (destLang === "ko") {
    return `[번역됨] ${translatedText}`;
  } else if (destLang === "en") {
    return `[Translated] ${translatedText}`;
  } else if (destLang === "ja") {
    return `[翻訳済] ${translatedText}`;
  } else if (destLang === "zh") {
    return `[已翻译] ${translatedText}`;
  } else {
    return `[Translated] ${translatedText}`;
  }
}
