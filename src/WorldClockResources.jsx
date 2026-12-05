const productPath = "/world-clock";
const contact = <a href="mailto:support@byteapps.studio">support@byteapps.studio</a>;
const updated = <p>Effective December 5, 2026 · Shenzhen Chengsi Technology Co., Ltd. (ByteApps Studio)</p>;

export const worldClockResources = {
  "/world-clock/privacy-policy": {
    productPath, title: "Privacy Policy", documentTitle: "World Clock Privacy Policy",
    description: "How World Clock handles your cities, widget settings, online data requests, and App Store purchases.",
    opening: updated,
    summary: "World Clock works without a ByteApps account. The app does not send us usage reports, collect analytics, or track you for advertising.",
    sections: [
      { id: "device", title: "What stays on your device", content: <>
        <p>Your city list, clock preferences, and saved widget designs are stored on your device. The app and its widgets share the settings they need to display your clocks. You can remove cities and saved designs in the app.</p>
        <p>If you start the widget trial, the app saves its start time in the device’s Keychain so it can tell when the trial ends.</p>
      </> },
      { id: "online-tools", title: "When a tool connects to the internet", content: <>
        <p>Your device contacts public data providers directly. Each provider can see the IP address used to make the request.</p>
        <ul>
          <li><strong>Weather.</strong> MET Norway receives the selected city’s coordinates and, where available, elevation. NOAA’s Aviation Weather Center receives nearby weather station codes. These refer to the city you look up. The app does not request your device’s GPS location.</li>
          <li><strong>Holidays.</strong> The app can fetch a public holiday calendar for the relevant region and year from government websites, jsDelivr, or OpenWorkdays.</li>
          <li><strong>Exchange rates.</strong> The app downloads a reference rate table from the European Central Bank. The amount you enter is converted on your device.</li>
        </ul>
      </> },
      { id: "purchases", title: "App Store purchases", content: <p>Apple processes purchases and restores. World Clock checks Apple’s signed transaction information to determine which widgets you can use. ByteApps does not receive your payment card details. <a href="https://www.apple.com/legal/privacy/">Apple’s Privacy Policy</a></p> },
      { id: "contact", title: "Support and privacy questions", content: <p>If you email {contact}, we receive your email address and the information you choose to send. We use it to respond to your request. You can use the same address for privacy questions or requests to delete your correspondence. We will post changes to this policy here.</p> },
    ],
  },
  "/world-clock/terms-of-use": {
    productPath, title: "Terms of Use", documentTitle: "World Clock Terms of Use",
    description: "Terms for using World Clock, its widgets, local tools, and optional Pro purchases.",
    opening: updated,
    sections: [
      { id: "license", title: "Using World Clock", content: <p>These terms cover World Clock - Desktop Widgets for iPhone and iPad, provided by ByteApps Studio. You may use the app and widgets on compatible Apple devices under the App Store usage rules. The App Store license is set out in <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/">Apple’s Standard End User License Agreement</a>.</p> },
      { id: "pro", title: "Widget access and World Clock Pro", content: <>
        <p>The in-app widget trial ends automatically. Starting it does not authorize a charge. To purchase Pro, choose a plan and confirm it with Apple. The purchase sheet shows the price, billing period, and terms for your storefront.</p>
        <p>Monthly and annual subscriptions renew automatically until canceled. Manage or cancel a subscription in your Apple Account subscription settings. Lifetime access is a one-time purchase. To recover an eligible purchase, open Settings in World Clock, choose Purchases &amp; Restoration, and select Restore using the Apple Account you purchased with.</p>
        <p>Apple handles billing and refund requests for App Store purchases. Your statutory consumer rights continue to apply. <a href="https://reportaproblem.apple.com/">Request a refund from Apple</a>.</p>
      </> },
      { id: "local-tools", title: "Clocks and local information", content: <p>Widget refreshes depend on the operating system. Weather, holiday calendars, reference exchange rates, and emergency listings may change or be unavailable. Check the source and update time when making plans. For a transaction, confirm the rate with your payment provider. In an emergency, contact the local emergency service directly.</p> },
      { id: "credits", title: "Artwork and data", content: <p>ByteApps and the credited contributors retain their rights to the software, artwork, and source data. Third-party materials remain subject to their respective licenses. Credits and source links are available under Settings → Artwork &amp; Data. The World Lights preview uses NASA Earth Observatory’s Black Marble imagery by Joshua Stevens, with Suomi NPP VIIRS data from Miguel Román, and daytime imagery from NASA GIBS.</p> },
      { id: "contact", title: "Contact and updates", content: <p>We will post updates to these terms on this page with their effective date. For questions about World Clock, contact {contact}. See the <a href="/world-clock/privacy-policy">World Clock Privacy Policy</a> for details about app data.</p> },
    ],
  },
  "/world-clock/faq": {
    productPath, title: "FAQ", documentTitle: "World Clock FAQ",
    description: "Add a Home Screen or Lock Screen clock, use StandBy on iPhone, or restore World Clock Pro.",
    faq: [
      { lang: "en", label: "English", contentsLabel: "On this page", sections: [
        { id: "add-widget", title: "How do I add a clock to my Home Screen?", content: <p>Open Widgets in World Clock and choose a style and size. Adjust the cities and colors, then tap Save Preset to keep your design. On the Home Screen, touch and hold an empty area, choose Edit → Add Widget, search for World Clock, and add the size you want.</p> },
        { id: "switch-preset", title: "How do I show a saved design?", content: <p>Touch and hold the clock on the Home Screen, choose Edit Widget, then select your saved design under My Widgets.</p> },
        { id: "lock-screen", title: "How do I add a Lock Screen clock?", content: <p>Touch and hold the Lock Screen, choose Customize, and select Lock Screen. Tap the widget area and look for World Clock. Choose Lock Screen Horizon, then tap Done.</p> },
        { id: "standby", title: "Can I use World Clock in StandBy?", content: <p>On iPhone, enable StandBy in Settings. Charge the locked iPhone in landscape, open the two-widget view, and touch and hold a widget stack. Tap Add and choose a small World Clock widget.</p> },
        { id: "restore", title: "How do I restore Pro?", content: <p>Use the Apple Account that made the purchase. In World Clock, open Settings → Purchases &amp; Restoration and tap Restore.</p> },
      ] },
      { lang: "zh-Hans", label: "简体中文", contentsLabel: "本页目录", sections: [
        { id: "add-widget-zh", title: "怎样把时钟添加到主屏幕？", content: <p>在世界时钟的「小组件」页选好样式和尺寸，调整城市与配色，再轻点「存为方案」。回到主屏幕，长按空白处，选择「编辑」→「添加小组件」，搜索「世界时钟」，选择需要的尺寸并添加。</p> },
        { id: "switch-preset-zh", title: "怎样显示已保存的方案？", content: <p>长按主屏幕上的时钟，轻点「编辑小组件」，在「我的组件」中选择已保存的方案。</p> },
        { id: "lock-screen-zh", title: "怎样添加锁屏时钟？", content: <p>长按锁定屏幕，选择「自定义」→「锁定屏幕」。轻点小组件区域，找到「世界时钟」，添加「锁屏晨昏线」，再轻点「完成」。</p> },
        { id: "standby-zh", title: "可以在待机显示中使用世界时钟吗？", content: <p>在 iPhone「设置」中打开「待机显示」。锁屏后横向立放并充电，滑到左右两个小组件的画面，长按其中一侧，轻点添加并选择小号世界时钟。</p> },
        { id: "restore-zh", title: "怎样恢复 Pro 购买？", content: <p>使用购买时的 Apple 账户，在世界时钟中打开「设置」→「购买与恢复」，轻点「恢复」。</p> },
      ] },
    ],
  },
};
