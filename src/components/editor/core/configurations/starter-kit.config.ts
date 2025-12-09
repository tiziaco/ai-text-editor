import StarterKit from '@tiptap/starter-kit';

export const starterKitConfig = StarterKit.configure({
	undoRedo: false,
	link: {
		openOnClick: true,
		autolink: true,
		defaultProtocol: 'https',
	}
});
