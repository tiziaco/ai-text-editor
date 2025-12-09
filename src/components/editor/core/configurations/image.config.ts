import Image from '@tiptap/extension-image';
import ImageResize from "tiptap-extension-resize-image";

export const imageConfig = Image.configure({ allowBase64: true });
export const imageResizeConfig = ImageResize;
