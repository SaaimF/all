const generateImagePath = (name) => `/images/${name}.png`;

const imageNames = [
  "dashboard",
  "dashboardactive",
  "producticon",
  "producticonactive",
  "listicon",
  "listiconactive",
  "profileicon",
  "profileiconactive",
  "selericon",
  "selericonactive",
  "tickicon",
  "tickiconactive",
  "cancelicon",
  "canceliconactive",
  "arrowbottomicon",
  "search",
  "searchdark",
  "notificationicon",
  "cancelicon",
  "calendar",
  "bagicon",
  "cashpayment",
  "completedorders",
  "dispute",
  "menuicon",
  "arrowup",
  "bestsalersavatar",
  "product",
  "aproved",
  "loginanime",
  "show",
  "hidden",
  "arrowrighticon",
  "kavin",
  "payment",
  "aprovedicon",
  "clipboard",
  "uploadicon",
  "avatar",
  "idcard",
  "idcardblur",
  "icardcut",
  "chackicon",
  "cross",
  "checkcircal",
  "cancelcircal",
  "cr",
  "cut",
  "logo",
  "categoryicon",
  "categoryiconactive"
];

export const IMAGES = imageNames.reduce((acc, name) => {
  acc[name.toUpperCase()] = generateImagePath(name);
  return acc;
}, {});



