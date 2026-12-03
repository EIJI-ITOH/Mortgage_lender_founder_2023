import { appIconResponse } from "../lib/app-icon";

// iPhone/iPad の「ホーム画面に追加」用アイコン（180×180）
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return appIconResponse(180);
}
