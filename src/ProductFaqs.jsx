// Content from the original bilingual ByteApps Super FAQs.

function FaqImage({ src, alt, width, height }) {
  return <figure className="faq-image">
    <a href={src} target="_blank" rel="noopener noreferrer">
      <img src={src} alt={alt} width={width} height={height} loading="lazy" decoding="async" />
    </a>
  </figure>;
}

export function ProductFaq({ languages }) {
  return <div className="faq-content">
    {languages.map(({ lang }, index) => (
      <input className="faq-language-radio" type="radio" name="faq-language" id={`faq-language-${lang}`}
        key={lang} defaultChecked={index === 0} />
    ))}
    <div className="faq-language-options" role="group" aria-label="FAQ language">
      {languages.map(({ lang, label }) => <label key={lang} htmlFor={`faq-language-${lang}`} lang={lang}>{label}</label>)}
    </div>
    {languages.map(({ lang, contentsLabel, sections }) => (
      <article className="legal-content faq-article" key={lang} lang={lang}>
        <nav className="faq-contents" aria-label={contentsLabel}>
          {sections.map(({ id, title }) => <a key={id} href={`#${id}`}>{title}</a>)}
        </nav>
        {sections.map(({ id, title, content }) => <section id={id} key={id} aria-labelledby={`${id}-title`}>
          <h2 id={`${id}-title`}>{title}</h2>
          {content}
        </section>)}
      </article>
    ))}
  </div>;
}

export const productFaqPages = {
  "/deskwidgets/faq": {
    title: "FAQ",
    documentTitle: "DeskWidgets FAQ",
    description: "Frequently asked questions and troubleshooting for DeskWidgets.",
    productPath: "/deskwidgets",
    faq: [
      {
        lang: "en", label: "English", contentsLabel: "On this page",
        sections: [
          { id: "block-15f93c285bf3403b9372b05f5dc94973", title: "1. All my desktop widgets suddenly appear on top of other windows. What happened?", content: <>
            <p>Don’t worry — you may have accidentally triggered the shortcut for bringing widgets to the front.</p>
            <p>The default shortcut is <strong>⌘B</strong>. Press <strong>⌘B</strong> again to move the widgets back behind your windows.</p>
            <p>You can also customize this shortcut in <strong>Settings</strong>.</p>
            <FaqImage src="/assets/faq/deskwidgets/widget-shortcut.webp" alt="DeskWidgets settings for the shortcut that brings widgets to the front" width={1600} height={1321} />
          </> },
          { id: "block-d4dd567e6d024be6ad0ff10e69e39dae", title: "2. My files disappear — what should I do?", content: <>
            <p>Don’t worry — your files are still safe.</p>
            <p>Go to <strong>Settings → Desktop File Storage Location</strong> and open the folder. Your original desktop files are stored there.</p>
            <FaqImage src="/assets/faq/deskwidgets/file-storage.webp" alt="Desktop file storage location in DeskWidgets settings" width={1448} height={1478} />
          </> },
          { id: "block-1565f4dcf30d4057bc3dd217668889b1", title: "3. My purchase status is missing", content: <>
            <p>Go to the in-app purchase page and tap <strong>Restore Purchases</strong>.</p>
            <p>Your purchase status will be restored automatically.</p>
            <p>In some cases, Apple’s purchase status synchronization service may be temporarily unstable, which can cause the status to appear missing.</p>
            <FaqImage src="/assets/faq/deskwidgets/restore-purchases.webp" alt="Restore Purchases on the DeskWidgets purchase screen" width={1210} height={1290} />
          </> },
        ],
      },
      {
        lang: "zh-Hans", label: "中文", contentsLabel: "本页目录",
        sections: [
          { id: "block-7f3aec29fce54376adec696481fbc23d", title: "1. 我的桌面小组件突然显示在所有窗口上方，怎么办？", content: <>
            <p>不用担心——你可能是不小心触发了将小组件置于最前面的快捷键。</p>
            <p>默认快捷键是 <strong>⌘B</strong>。再次按下 <strong>⌘B</strong>，即可将小组件移回窗口后方。</p>
            <p>你也可以在<strong>设置</strong>中自定义此快捷键。</p>
            <FaqImage src="/assets/faq/deskwidgets/widget-shortcut.webp" alt="DeskWidgets 将小组件置于最前面的快捷键设置" width={1600} height={1321} />
          </> },
          { id: "block-882250cae03945fdbbced580988735a2", title: "2. 我的文件消失了，该怎么办？", content: <>
            <p>不用担心——你的文件仍然安全保存着。</p>
            <p>前往<strong>设置 → 桌面文件存储位置</strong>并打开对应文件夹。你原来的桌面文件都保存在那里。</p>
            <FaqImage src="/assets/faq/deskwidgets/file-storage.webp" alt="DeskWidgets 设置中的桌面文件存储位置" width={1448} height={1478} />
          </> },
          { id: "block-6acfbc6d087848f3990828dbdba98576", title: "3. 我的购买状态不见了，怎么办？", content: <>
            <p>前往应用内购买页面，点击<strong>恢复购买</strong>。</p>
            <p>你的购买状态将自动恢复。</p>
            <p>在某些情况下，Apple 的购买状态同步服务可能暂时不稳定，导致购买状态显示缺失。</p>
            <FaqImage src="/assets/faq/deskwidgets/restore-purchases.webp" alt="DeskWidgets 购买页面上的恢复购买按钮" width={1210} height={1290} />
          </> },
        ],
      },
    ],
  },
  "/desktop-organizer/faq": {
    title: "FAQ",
    documentTitle: "Desktop Organizer FAQ",
    description: "Frequently asked questions and troubleshooting for Desktop Organizer.",
    productPath: "/desktop-organizer",
    faq: [
      {
        lang: "en", label: "English", contentsLabel: "On this page",
        sections: [
          { id: "block-3e9478d41a0d807ab0bdd62f38d6d9a9", title: "How does Desktop Organizer work?", content: <>
            <p><strong>Desktop Organizer does not store your files inside the app.</strong></p>
            <p>When you first use the app, you’ll be asked to choose a <strong>storage location for your desktop files</strong>. Once set, Desktop Organizer creates a <strong>DesktopOrganizer</strong> folder in that location. The original files you place in your desktop sections are stored there.</p>
            <p>Whenever you create a new desktop section, a corresponding folder is created inside the <strong>DesktopOrganizer</strong> folder. These are real files and folders that you can access directly in <strong>Finder</strong>.</p>
            <p>The sections you see on your desktop are essentially a <strong>visual layer</strong> that reads and displays the contents of those folders. <strong>The sections themselves do not store your files and do not have permission to delete the original files.</strong></p>
            <FaqImage src="/assets/faq/desktop-organizer/file-storage-overview.webp" alt="Desktop zones next to their corresponding folders in Finder" width={1600} height={917} />
          </> },
          { id: "block-3e9478d41a0d807ba7c7e05c7f08945f", title: "1. When composing an email, how do I attach files from my desktop?", content: <>
            <p><strong>Method 1: Use an email client that supports drag-and-drop (recommended)</strong></p>
            <p>Drag the file directly from the desktop zone to:</p>
            <ul>
              <li>the email compose window, or</li>
              <li>the attachment area</li>
            </ul>
            <figure className="faq-image">
              <video controls playsInline preload="none" width="800" height="404" poster="/assets/faq/desktop-organizer/attach-email-poster.webp" aria-label="Drag a file from a desktop zone into an email">
                <source src="/assets/faq/desktop-organizer/attach-email-en.mp4" type="video/mp4" />
              </video>
            </figure>
            <p><strong>Method 2: For email clients that don’t support drag-and-drop</strong></p>
            <ol>
              <li>In the email composer, click “Add attachment”.</li>
              <li>Go to the “Desktop file storage location” you previously set.</li>
              <li>Select the file(s) you need and upload.</li>
            </ol>
            <aside className="faq-tip">
              <p>Tip: If it’s hard to select certain files inside the zone frame, you can temporarily drag them out of the frame to attach them. After uploading, drag them back into the frame.</p>
            </aside>
          </> },
          { id: "block-3e9478d41a0d80bfaea8f52b628be4b6", title: "2. Where are my desktop files stored?", content: <>
            <p>To enable the zoning feature, the <strong>original files</strong> on your desktop are stored together in the “Desktop file storage location” you configured. The default path is:</p>
            <ul>
              <li>Document - <em>DesktopOrganizer</em> folder</li>
            </ul>
            <p>You can quickly find/confirm this path from:</p>
            <ul>
              <li>Zone settings</li>
              <li>Menu bar</li>
              <li>App settings</li>
              <li>After deleting each zone (a prompt will show the path)</li>
            </ul>
            <FaqImage src="/assets/faq/desktop-organizer/file-storage.webp" alt="Desktop Organizer settings showing the file storage location" width={1599} height={503} />
          </> },
          { id: "block-3e9478d41a0d803aa063f90f839da417", title: "3. My original files are missing—what happened?", content: <>
            <p>If your original files seem to “disappear”, it’s usually one of the following. Troubleshoot in order:</p>
            <h3>3.1 Accidental deletion or a third-party cleaner removed the storage directory (the DesktopOrganizer folder)</h3>
            <ul>
              <li>Check the Trash first</li>
              <li>Use system-wide search (Spotlight) to search for the filename or <em>DesktopOrganizer</em></li>
            </ul>
            <h3>3.2 The storage directory (DesktopOrganizer folder) was renamed</h3>
            <ul>
              <li>Rename it back to the original name, otherwise the app can’t read it</li>
              <li>You can also use system-wide search to confirm the folder still exists</li>
            </ul>
            <h3>3.3 iCloud sync changed the storage path you configured</h3>
            <p>When you enable iCloud “Desktop &amp; Documents” sync, or toggle iCloud sync settings, the file path may change:</p>
            <FaqImage src="/assets/faq/desktop-organizer/icloud-desktop-documents.webp" alt="iCloud Drive settings for Desktop &amp; Documents folders" width={926} height={1144} />
            <ul>
              <li>Check whether there is a <em>DesktopOrganizer</em> folder under iCloud Drive</li>
            </ul>
            <FaqImage src="/assets/faq/desktop-organizer/icloud-organizer-folder.webp" alt="A macOS prompt explaining where Desktop and Documents items moved in iCloud Drive" width={622} height={702} />
            <ul>
              <li>Check for folders like “Document - <em>username’s</em> - Mac”</li>
            </ul>
            <FaqImage src="/assets/faq/desktop-organizer/icloud-mac-documents.webp" alt="A Documents folder associated with a Mac in iCloud Drive" width={1599} height={951} />
            <ul>
              <li>Try a system-wide search for related folder names</li>
            </ul>
            <h3>3.4 When disabling/enabling iCloud, you chose “Remove local files”</h3>
            <ul>
              <li>Check iCloud (cloud) to confirm whether the files still exist</li>
              <li>In this case, iCloud clears the local copies; your files remain in the cloud</li>
            </ul>
            <h3>3.5 You’re using an external drive as the storage directory</h3>
            <ul>
              <li>If the drive is unstable or disconnected, the app may temporarily be unable to read it</li>
              <li>Confirm the external drive is connected, then look for the directory on that drive</li>
            </ul>
          </> },
          { id: "block-3e9478d41a0d80d3be18d298c910b444", title: "4. I changed the source folder, but the desktop zones didn’t update—why?", content: <>
            <p>Sometimes, due to system behavior, reverse-sync updates can be delayed. Recommended:</p>
            <ul>
              <li>Right-click in the zone area and select “Refresh” (or trigger a refresh once)</li>
            </ul>
            <FaqImage src="/assets/faq/desktop-organizer/refresh-zone.webp" alt="The Refresh command in a desktop zone’s menu" width={1554} height={1142} />
          </> },
          { id: "block-3e9478d41a0d80e09d5ffca8a77c716f", title: "5. How do I enable right-click on my system?", content: <>
            <p>In System Settings, find “Mouse” or “Trackpad”, then enable “Secondary click”.</p>
            <FaqImage src="/assets/faq/desktop-organizer/secondary-click.webp" alt="Secondary click settings in macOS" width={1600} height={906} />
          </> },
        ],
      },
      {
        lang: "zh-Hans", label: "中文", contentsLabel: "本页目录",
        sections: [
          { id: "block-3e9478d41a0d802ca4a1e2a4d99ffa3b", title: "桌面整理大师是如何工作的？", content: <>
            <p><strong>桌面整理大师不会将您的文件存储在软件内部。</strong></p>
            <p>首次使用 App 时，我们会请您设置一个<strong>桌面文件存储目录</strong>。设置完成后，我们会在该目录中创建一个 <strong>DesktopOrganizer</strong> 文件夹，您放入桌面分区的原始文件都会存储在这里。</p>
            <p>当您创建一个新的桌面分区时，我们会在 <strong>DesktopOrganizer</strong> 中创建一个对应的文件夹。所有文件和文件夹都真实存在于 macOS 的<strong>访达（Finder）</strong>中。</p>
            <p>您在桌面上看到的分区，更像是一个<strong>展示层</strong>：它负责读取并显示对应文件夹中的内容，<strong>分区本身不会存储文件，也没有删除原始文件的权限。</strong></p>
            <FaqImage src="/assets/faq/desktop-organizer/file-storage-overview.webp" alt="桌面分区与访达中对应的文件夹" width={1600} height={917} />
          </> },
          { id: "block-3e9478d41a0d8054a20bdc60a05e5d15", title: "1. 发邮件时，如何上传桌面文件？", content: <>
            <p><strong>方法 1：支持拖拽的邮箱（推荐）</strong></p>
            <p>把文件从桌面分区中直接拖拽到：</p>
            <ul>
              <li>邮件编辑窗口，或</li>
              <li>附件区域</li>
            </ul>
            <FaqImage src="/assets/faq/desktop-organizer/attach-email-zh.webp" alt="从桌面分区添加邮件附件" width={800} height={403} />
            <p><strong>方法 2：不支持拖拽的邮箱</strong></p>
            <ol>
              <li>在邮件里选择「添加附件」。</li>
              <li>进入你设置过的「桌面文件存储位置」。</li>
              <li>选中所需文件上传即可。</li>
            </ol>
            <aside className="faq-tip">
              <p>小技巧：如果某些文件在分区框内不方便选中，可以先把文件临时拖出分区框上传；上传完成后再拖回分区框。</p>
            </aside>
          </> },
          { id: "block-3e9478d41a0d8069bbedd47511bc5a2f", title: "2. 桌面文件存在哪里？", content: <>
            <p>为了实现分区功能，你桌面上的<strong>原始文件</strong>会被统一存放到你设置的「桌面文件存储位置」里。默认路径为：</p>
            <ul>
              <li>Document - <em>DesktopOrganizer</em> 文件夹</li>
            </ul>
            <p>你可以在以下入口快速找到/确认该路径：</p>
            <ul>
              <li>分区设置</li>
              <li>菜单栏</li>
              <li>App 设置</li>
              <li>删除每个分区后（会提示/展示路径）</li>
            </ul>
            <FaqImage src="/assets/faq/desktop-organizer/file-storage.webp" alt="桌面整理大师设置中的文件存储位置" width={1599} height={503} />
          </> },
          { id: "block-3e9478d41a0d80a6ac12c7be4adfba29", title: "3. 我的源文件不见了？", content: <>
            <p>源文件“消失”通常是以下几类原因，建议按顺序排查：</p>
            <h3>3.1 手误或第三方清理软件删除了存储目录（DesktopOrganizer 文件夹）</h3>
            <ul>
              <li>先去垃圾桶查找是否被删除</li>
              <li>再用系统全局搜索（Spotlight）搜索文件名或 <em>DesktopOrganizer</em></li>
            </ul>
            <h3>3.2 修改了存储目录（DesktopOrganizer 文件夹）的名称</h3>
            <ul>
              <li>需要改回原名称，否则 App 无法读取</li>
              <li>同样可以用系统全局搜索确认文件夹是否还在</li>
            </ul>
            <h3>3.3 iCloud 同步导致设置的存储目录位置发生变化</h3>
            <p>当开启 iCloud 的「同步桌面与文稿」选项，或在 iCloud 同步开关切换时，文件路径可能变化：</p>
            <FaqImage src="/assets/faq/desktop-organizer/icloud-desktop-documents.webp" alt="iCloud 云盘的桌面与文稿文件夹设置" width={926} height={1144} />
            <ul>
              <li>去电脑的 iCloud Drive 目录下查看是否存在 <em>DesktopOrganizer</em> 文件夹
                <FaqImage src="/assets/faq/desktop-organizer/icloud-organizer-folder.webp" alt="macOS 提示桌面和文稿项目已移到 iCloud 云盘" width={622} height={702} />
              </li>
              <li>检查是否出现类似「Document - 用户名 - Mac」的文件夹
                <FaqImage src="/assets/faq/desktop-organizer/icloud-mac-documents.webp" alt="iCloud 云盘中与 Mac 关联的文稿文件夹" width={1599} height={951} />
              </li>
              <li>尝试全局搜索相关文件夹名称</li>
            </ul>
            <h3>3.4 关闭/开启 iCloud 时选择了“清空本地”</h3>
            <ul>
              <li>去 iCloud 云端确认文件是否仍存在</li>
              <li>这种情况下，本地文件会被 iCloud 清空，文件被保存在云端，可去云端查看</li>
            </ul>
            <FaqImage src="/assets/faq/desktop-organizer/icloud-remove-local-files.webp" alt="iCloud 提示清空本地文件副本" width={920} height={1110} />
            <FaqImage src="/assets/faq/desktop-organizer/icloud-cloud-files.webp" alt="存储在 iCloud 云盘中的文件" width={1040} height={1190} />
            <h3>3.5 使用外接硬盘作为存储目录</h3>
            <ul>
              <li>外接硬盘不稳定或断开时，App 会暂时读取不到</li>
              <li>请确认外接硬盘已连接，并在硬盘内查找对应目录</li>
            </ul>
          </> },
          { id: "block-3e9478d41a0d804e8c77d3a59fd6675a", title: "4. 源文件夹修改了，但桌面分区没有变化？", content: <>
            <p>有时由于系统原因，反向更新会有延时。建议：</p>
            <ul>
              <li>在分区区域右键，选择「刷新」（或触发一次刷新动作）</li>
            </ul>
          </> },
          { id: "block-3e9478d41a0d807e962bd9a31ddbc6f9", title: "5. 如何开启系统右键？", content: <>
            <p>在系统设置中找到「鼠标」或「触控板」，开启「辅助点按/第二点击」即可。</p>
            <FaqImage src="/assets/faq/desktop-organizer/secondary-click.webp" alt="macOS 辅助点按设置" width={1600} height={906} />
          </> },
        ],
      },
    ],
  },
};
