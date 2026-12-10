import { Capacitor } from '@capacitor/core';
import { Filesystem } from '@capacitor/filesystem';
import { Share } from '@capacitor/share';
window.NativeApp = { Filesystem, Share, isNative: Capacitor.isNativePlatform() };
