import "./google-name.css";
import "./globals.css";
const originalMetadata = {"title": "琉球鉄板OHANA｜沖縄・名護 喜瀬・店舗案内", "description": "名護市喜瀬の完全個室の鉄板焼き、琉球鉄板OHANA。黒毛和牛を中心にしたコースを、庭を望む個室で。完全予約制・1日最大3組、各部2時間のお食事です。", "alternates": {"canonical": "https://ryukyu-teppan-ohana.vercel.app/"}, "robots": {"index": true, "follow": true}, "openGraph": {"title": "琉球鉄板OHANA｜沖縄・名護 喜瀬", "description": "名護市喜瀬の完全個室の鉄板焼き、琉球鉄板OHANA。黒毛和牛を中心にしたコースを、庭を望む個室で。完全予約制・1日最大3組、各部2時間のお食事です。", "url": "https://ryukyu-teppan-ohana.vercel.app/", "locale": "ja_JP", "type": "website", "images": ["https://ryukyu-teppan-ohana.vercel.app/images/refresh-hero.jpg"]}, "twitter": {"card": "summary_large_image", "title": "琉球鉄板OHANA", "description": "名護市喜瀬の完全個室の鉄板焼き、琉球鉄板OHANA。黒毛和牛を中心にしたコースを、庭を望む個室で。完全予約制・1日最大3組、各部2時間のお食事です。"}};
export default function Layout({children}){return <html lang="ja"><body>{children}</body></html>}

export const metadata = {...originalMetadata, title:"琉球鉄板OHANA", openGraph:{...originalMetadata.openGraph,title:"琉球鉄板OHANA"},twitter:{...originalMetadata.twitter,title:"琉球鉄板OHANA"}};
