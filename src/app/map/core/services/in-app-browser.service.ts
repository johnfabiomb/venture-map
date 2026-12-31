// Detects in-app browsers (Instagram, Facebook, Line, TikTok, Snapchat, LinkedIn, any Android WebView) where Google sign-in is refused. The sign-in screens (sign-in-form,
// auth-modal, welcome-popup) then send Android visitors on to Chrome and everyone else to the email-link form. Reads navigator.userAgent only.
import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class InAppBrowserService {

  isInAppBrowser(): boolean {
    const ua = navigator.userAgent;
    // The apps by name (TikTok writes itself "musical_ly" with an underscore, or "BytedanceWebview"), and on Android any
    // WebView ("; wv)"), which is what Google refuses: Chrome Custom Tabs, where Gmail and others open links, do not carry it.
    return /Instagram|FBAN|FBAV|FB_IAB|FB4A|Line\/|musical_ly|BytedanceWebview|TikTok|Snapchat|LinkedInApp/i.test(ua)
      || /Android.*; wv\)/.test(ua);
  }

  isAndroid(): boolean {
    return /android/i.test(navigator.userAgent);
  }

  /** Launches the current URL in Chrome on Android via the intent:// scheme. */
  // The callers check isAndroid() first; other systems use the email-link form instead.
  openInChrome(): void {
    const stripped = window.location.href.replace(/^https?:\/\//, '');
    window.location.href = `intent://${stripped}#Intent;scheme=https;package=com.android.chrome;end`;
  }
}
