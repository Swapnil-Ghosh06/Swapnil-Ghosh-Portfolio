import { sticker, stickerNames } from "@/components/ui/sticker-trail";

// the sticker sheet minus its two lilac stickers: this site has no purple in it
export const FACES = stickerNames.filter((n) => n !== "planet" && n !== "ghost").map((n) => sticker(n, 0.8));
