// Product policy text from the corresponding ByteApps Super page.
export const productPolicyNavigation = {
  "/deskwidgets": {
    name: "DeskWidgets",
    supportEmail: "support@deskwidgets.com",
    faqHref: "https://byteapps.super.site/deskwidgets/faq",
  },
  "/desktop-organizer": {
    name: "Desktop Organizer",
    supportEmail: "support@desktoporganizer.app",
    faqHref: "https://byteapps.super.site/desktop-organizer/faq",
  },
};

export const productLegalPages = {
  "/deskwidgets/privacy-policy": {
    title: "Privacy Policy",
    documentTitle: "DeskWidgets Privacy Policy",
    description: "Read the privacy policy for the DeskWidgets app.",
    productPath: "/deskwidgets",
    opening: <>
      <p>This privacy policy aims to explain how our application, DeskWidgets (hereinafter referred to as "this application"), handles user privacy. Please read the following carefully to understand our privacy protection measures.</p>
    </>,
    sections: [
      { id: "no-collection-or-use-of-any-user-information", title: "1. No Collection or Use of Any User Information", content: <>
        <p>This application does not collect any information from users. During the use of this application, it will not request, store, or collect your personal information, device information, or any other form of data.</p>
      </> },
      { id: "data-security", title: "2. Data Security", content: <>
        <p>Given that this application does not collect any user information, you do not have to worry about your data being leaked or abused while using this application.</p>
      </> },
      { id: "changes-to-the-privacy-policy", title: "3. Changes to the Privacy Policy", content: <>
        <p>We may update this privacy policy from time to time. When this privacy policy changes, we will post the updated version on this page. It is recommended that you regularly check this privacy policy to understand our latest policy on protecting your privacy.</p>
      </> },
      { id: "contact-us", title: "4. Contact Us", content: <>
        <p>If you have any questions or suggestions about this privacy policy, please feel free to contact us at <a href="mailto:support@deskwidgets.com">support@deskwidgets.com</a></p>
      </> },
    ],
  },
  "/deskwidgets/terms-of-use": {
    title: "Terms of Use",
    documentTitle: "DeskWidgets Terms of Use",
    description: "Read the terms of use for the DeskWidgets app.",
    productPath: "/deskwidgets",
    opening: <>
      <p><strong>Version No. 1 dated  June  26, 2024.</strong></p>
      <p>In this license agreement (the “Agreement“), capitalized terms mean:</p>
      <p>Application - any application that belongs to the Right Holder. The list of Applications is available on the Right Holder's website：<a href="https://www.deskwidgets.com/">https://www.deskwidgets.com/</a></p>
      <p>User - he person who uses the Application.</p>
      <p>App Store - Apple Platform (owned by Apple, Inc.), through which the User may access or install the Application on his or her Device.</p>
      <p>Device - authorized smartphone, tablet, personal computer or other device that the User uses legally.</p>
      <p>Subscription - the amount of rights granted to the User for a fee.</p>
      <p>Fee - the price of the Subscription for a certain period.</p>
      <p>Card - a bank card, the details of which are specified by the User in the Account for purchases in the App Store.</p>
      <p>Account - User's App Store account, which is required to access the functionality of the Application.</p>
      <p>Content - text, links, software, audio, graphic or video images, tags, or other materials or information.</p>
      <p>Policy - The rules governing the collection, processing and protection of the User's personal data during the use of the Application. sAvailable at: <a href="https://byteapps.super.site/deskwidgets/privacy-policy">https://byteapps.super.site/deskwidgets/privacy-policy</a></p>
    </>,
    sections: [
      { id: "general-provisions", title: "1. General provisions", content: <>
        <p>1.1. The Right Holder grants the User a non-exclusive, personal (non-transferable) license to download the Application onto the Device and use it in accordance with the terms of the Agreement.</p>
        <p>1.2. By downloading, accessing or using the Application, the User agrees to the terms of the Agreement and the Policy.</p>
        <p>1.3. If the User does not agree with any of the terms of the Agreement or the Policy, he shall not download or use the Application.</p>
        <p>1.4. By downloading the Application, the User confirms that in accordance with the laws of the country of his/her location the age of the User allows him/her to use the Application under the terms of the Agreement and the Policy. If the User's age does not allow him/her to accept the terms of the Agreement and the Policy, he/she guarantees that the legal representative has read and agrees with the Agreement and the Policy and allows to use the Application.</p>
      </> },
      { id: "subscription", title: "2. Subscription", content: <>
        <p>2.1. The Right Holder has the right to provide access to the Application or its individual functionality via Subscription.</p>
        <p>2.2. The Right Holder is entitled to provide a trial period of the functionality available under the Subscription for the period specified in the Application.</p>
        <p>2.3. Subscription period depends on the Subscription Fee paid by the User.</p>
        <p>2.4. The Fee is listed in the Application. The Fee does not include possible commissions of payment providers.</p>
        <p>2.5. The Right Holder has the right at its own discretion and unilaterally to set discounts on the Fee, to change it, and the fee paid for the Subscription is not subject to change. The Right Holder notifies about changes in the Fee by posting information in the Application.</p>
        <p>2.6. If the App Store has returned the payment for the Subscription to the User, the Right Holder shall block access to the functionality under the Subscription.</p>
        <p>2.7. Information about the activated Fee and the number of remaining days of use is contained in the Account.</p>
      </> },
      { id: "payments", title: "3. Payments", content: <>
        <p>3.1. The Fee selected by the User is debited from the Card when the User confirms the purchase, and then automatically.</p>
        <p>3.2. Subscription renewal Fees shall be charged from the Card until the end of the current Subscription period or at the end of the Subscription period, depending on the App Store approach regarding the original Subscription Fee.</p>
        <p>3.3. User may manage Subscriptions and disable their automatic renewal by means of the Account.</p>
        <p>3.3.1. The User has the right to cancel Subscriptions during the trial period. If the User fails to cancel the Subscription before the end of the trial period within the period set by the App Store, the payment for the Subscription will be charged from the Card.</p>
        <p>3.3.2. If the User cancels a Subscription, the cancellation shall be effective after the end of the last day of the Subscription period. If the User has not canceled the Subscription for the next period, the Fee will be charged from the Card.</p>
        <p>3.4. User's payment for the Fee shall be processed through the App Store interface.</p>
        <p>3.5. If the Card is not attached to the Account, its details are invalid or there are not enough funds to pay for the Subscription, the Right Holder does not provide access to the Subscription.</p>
        <p>3.6. No refunds shall be made for the paid but unused Subscription period.</p>
      </> },
      { id: "restrictions", title: "4. Restrictions", content: <>
        <p>4.1. The User shall not:</p>
        <p>4.1.1. sell, distribute, sublicense, assign, or provide simultaneous access on multiple Devices, unless expressly permitted(允许) in a particular Application by the Right Holder and specified in the App Store.</p>
        <p>4.1.2. use the Application in ways not stipulated by the Agreement;</p>
        <p>4.1.3. try to evade the technical limitations set by the Application;</p>
        <p>4.1.4. use third-party programs or other means to improve/automate the features of the Application;</p>
        <p>4.1.5. use the Application for illegal activities;</p>
        <p>4.1.6. decompile, disassemble, reverse engineer, or create derivative works from the Application or parts thereof.</p>
        <p>4.2. The User can access the Application from Devices with certain characteristics specified in the description of the Application.</p>
        <p>4.3. The Application may contain restrictions on the number of available languages.</p>
        <p>4.4. The Right Holder may restrict the use of certain features of the Application for all or certain Users.</p>
        <p>4.5. The Application or certain functionality may not be available to the User at certain times or in certain territories, including for technical reasons.</p>
      </> },
      { id: "liability", title: "5. Liability", content: <>
        <p>5.1. The Application is provided “as is“. Right Holder does not guarantee that the Application meets the User's expectations, and is be provided continuously, quickly, reliably and error-free.</p>
        <p>5.2. The User carries the responsibility for:</p>
        <p>5.2.1. relevance, reliability, absence of third-party claims in relation to the provided Content;</p>
        <p>5.2.2. compliance with the laws of the country of location when using the Application. The User shall comply with the restrictions on the use of the Application, which are imposed on it by the law of the country of its location.</p>
        <p>5.3. Right holder shall not be liable for:</p>
        <p>5.3.1. specialized resources and quality of channels of public communication networks, through which the access to the Application is provided, as well as caused by interruptions in the provision of services by contractors;</p>
        <p>5.3.2. breakdowns or other malfunctions of the Device, which occurred during the use of the Application;</p>
        <p>5.3.3. consequences caused by the loss or disclosure by the User of his data required to access the Application;</p>
        <p>5.3.4. errors and/or violations related to the use of the Application and arising because of unlawful actions of third parties;</p>
        <p>5.3.5. failures and interruptions in the operation of the Application caused by force majeure. Such circumstances must be confirmed by certificates from the competent authorities not later than ten (10) working days after their commencement</p>
        <p>5.3.6. failures and interruptions in the operation of the Application caused by actions of government authorities, including law enforcement authorities, relating to seizure and/or confiscation, or otherwise preventing access to the servers of contractors hosting the Application;</p>
        <p>5.3.7. actions and payment terms set forth in the App Store.</p>
        <p>5.4. The liability of the Right Holder shall not exceed the amount of payment transferred by the User.</p>
      </> },
      { id: "disputes", title: "6. Disputes", content: <>
        <p>6.1. The Parties shall comply with the pre-trial (claim) procedure for dispute resolution.</p>
        <p>6.2. The deadline for replying to the claim is 10 (ten) business days from the date of its receipt by the recipient Party.</p>
        <p>6.3. If the dispute cannot be resolved through the claim procedure, the dispute shall be referred to court in accordance with the legislation of the Republic of Kazakhstan.</p>
      </> },
      { id: "updates", title: "7. Updates", content: <>
        <p>7.1. The Right Holder shall not be obliged to provide the User with new versions of the Application.</p>
        <p>7.2. The Right Holder shall be entitled to add or remove any features of the Application at its sole discretion with or without prior notice.</p>
        <p>7.3. The Right Holder is entitled to send a notice to the User about the need to update the Application due to the availability of a new version or to update the Application automatically.</p>
        <p>7.4. The Right Holder is entitled not to support previous versions of the Application when updates or subsequent versions of the Application appear.</p>
        <p>7.5. The Right Holder is entitled to update the Agreement at any time. The Right Holder recommends the User to re-read the Agreement. The new version of the Agreement comes into force from the moment of its posting at<a href="https://www.byteapps.tech/">:</a> <a href="https://byteapps.super.site/deskwidgets/terms-of-use">https://byteapps.super.site/deskwidgets/terms-of-use</a></p>
        <p>7.6. The User shall check the Agreement for changes on his/her own.</p>
        <p>7.7. The User agrees to the changes in the Agreement if he/she continues to use the Application.</p>
      </> },
      { id: "final-provisions", title: "8. Final provisions", content: <>
        <p>8.1. The Right Holder shall process the User's personal data in order to perform the Agreement on the basis of the Policy.</p>
        <p>8.2. The Right Holder has the right to send notices to the User under the Agreement using the contact information specified by the User or to place them in the Application.</p>
        <p>8.3. The invalidity or unenforceability of one or more provisions of the Agreement, for whatever reasons, shall not affect the validity or enforceability of the remaining provisions of the Agreement.</p>
        <p>8.4. The current version of this Agreement is available to the User at: <a href="https://byteapps.super.site/deskwidgets/terms-of-use">https://byteapps.super.site/deskwidgets/terms-of-use</a></p>
      </> },
    ],
  },
  "/desktop-organizer/privacy-policy": {
    title: "Privacy Policy",
    documentTitle: "Desktop Organizer Privacy Policy",
    description: "Read the privacy policy for the Desktop Organizer app.",
    productPath: "/desktop-organizer",
    opening: <>
      <p>This privacy policy aims to explain how our application, Desktop Organizer (hereinafter referred to as "this application"), handles user privacy. Please read the following carefully to understand our privacy protection measures.</p>
    </>,
    sections: [
      { id: "no-collection-or-use-of-any-user-information", title: "1. No Collection or Use of Any User Information", content: <>
        <p>This application does not collect any information from users. During the use of this application, it will not request, store, or collect your personal information, device information, or any other form of data.</p>
      </> },
      { id: "data-security", title: "2. Data Security", content: <>
        <p>Given that this application does not collect any user information, you do not have to worry about your data being leaked or abused while using this application.</p>
      </> },
      { id: "changes-to-the-privacy-policy", title: "3. Changes to the Privacy Policy", content: <>
        <p>We may update this privacy policy from time to time. When this privacy policy changes, we will post the updated version on this page. It is recommended that you regularly check this privacy policy to understand our latest policy on protecting your privacy.</p>
      </> },
      { id: "contact-us", title: "4. Contact Us", content: <>
        <p>If you have any questions or suggestions about this privacy policy, please feel free to contact us at <a href="mailto:support@desktoporganizer.app">support@desktoporganizer.app</a></p>
      </> },
    ],
  },
  "/desktop-organizer/terms-of-use": {
    title: "Terms of Use",
    documentTitle: "Desktop Organizer Terms of Use",
    description: "Read the terms of use for the Desktop Organizer app.",
    productPath: "/desktop-organizer",
    opening: <>
      <p><strong>Version No. 1 dated  June  26, 2024.</strong></p>
      <p>In this license agreement (the “Agreement“), capitalized terms mean:</p>
      <p>Application - any application that belongs to the Right Holder. The list of Applications is available on the Right Holder's website：<a href="https://www.desktoporganizer.app/">https://www.desktoporganizer.app/</a></p>
      <p>User - he person who uses the Application.</p>
      <p>App Store - Apple Platform (owned by Apple, Inc.), through which the User may access or install the Application on his or her Device.</p>
      <p>Device - authorized smartphone, tablet, personal computer or other device that the User uses legally.</p>
      <p>Subscription - the amount of rights granted to the User for a fee.</p>
      <p>Fee - the price of the Subscription for a certain period.</p>
      <p>Card - a bank card, the details of which are specified by the User in the Account for purchases in the App Store.</p>
      <p>Account - User's App Store account, which is required to access the functionality of the Application.</p>
      <p>Content - text, links, software, audio, graphic or video images, tags, or other materials or information.</p>
      <p>Policy - The rules governing the collection, processing and protection of the User's personal data during the use of the Application. sAvailable at: <a href="https://byteapps.super.site/desktop-organizer/privacy-policy">https://byteapps.super.site/desktop-organizer/privacy-policy</a></p>
    </>,
    sections: [
      { id: "general-provisions", title: "1. General provisions", content: <>
        <p>1.1. The Right Holder grants the User a non-exclusive, personal (non-transferable) license to download the Application onto the Device and use it in accordance with the terms of the Agreement.</p>
        <p>1.2. By downloading, accessing or using the Application, the User agrees to the terms of the Agreement and the Policy.</p>
        <p>1.3. If the User does not agree with any of the terms of the Agreement or the Policy, he shall not download or use the Application.</p>
        <p>1.4. By downloading the Application, the User confirms that in accordance with the laws of the country of his/her location the age of the User allows him/her to use the Application under the terms of the Agreement and the Policy. If the User's age does not allow him/her to accept the terms of the Agreement and the Policy, he/she guarantees that the legal representative has read and agrees with the Agreement and the Policy and allows to use the Application.</p>
      </> },
      { id: "subscription", title: "2. Subscription", content: <>
        <p>2.1. The Right Holder has the right to provide access to the Application or its individual functionality via Subscription.</p>
        <p>2.2. The Right Holder is entitled to provide a trial period of the functionality available under the Subscription for the period specified in the Application.</p>
        <p>2.3. Subscription period depends on the Subscription Fee paid by the User.</p>
        <p>2.4. The Fee is listed in the Application. The Fee does not include possible commissions of payment providers.</p>
        <p>2.5. The Right Holder has the right at its own discretion and unilaterally to set discounts on the Fee, to change it, and the fee paid for the Subscription is not subject to change. The Right Holder notifies about changes in the Fee by posting information in the Application.</p>
        <p>2.6. If the App Store has returned the payment for the Subscription to the User, the Right Holder shall block access to the functionality under the Subscription.</p>
        <p>2.7. Information about the activated Fee and the number of remaining days of use is contained in the Account.</p>
      </> },
      { id: "payments", title: "3. Payments", content: <>
        <p>3.1. The Fee selected by the User is debited from the Card when the User confirms the purchase, and then automatically.</p>
        <p>3.2. Subscription renewal Fees shall be charged from the Card until the end of the current Subscription period or at the end of the Subscription period, depending on the App Store approach regarding the original Subscription Fee.</p>
        <p>3.3. User may manage Subscriptions and disable their automatic renewal by means of the Account.</p>
        <p>3.3.1. The User has the right to cancel Subscriptions during the trial period. If the User fails to cancel the Subscription before the end of the trial period within the period set by the App Store, the payment for the Subscription will be charged from the Card.</p>
        <p>3.3.2. If the User cancels a Subscription, the cancellation shall be effective after the end of the last day of the Subscription period. If the User has not canceled the Subscription for the next period, the Fee will be charged from the Card.</p>
        <p>3.4. User's payment for the Fee shall be processed through the App Store interface.</p>
        <p>3.5. If the Card is not attached to the Account, its details are invalid or there are not enough funds to pay for the Subscription, the Right Holder does not provide access to the Subscription.</p>
        <p>3.6. No refunds shall be made for the paid but unused Subscription period.</p>
      </> },
      { id: "restrictions", title: "4. Restrictions", content: <>
        <p>4.1. The User shall not:</p>
        <p>4.1.1. sell, distribute, sublicense, assign, or provide simultaneous access on multiple Devices, unless expressly permitted(允许) in a particular Application by the Right Holder and specified in the App Store.</p>
        <p>4.1.2. use the Application in ways not stipulated by the Agreement;</p>
        <p>4.1.3. try to evade the technical limitations set by the Application;</p>
        <p>4.1.4. use third-party programs or other means to improve/automate the features of the Application;</p>
        <p>4.1.5. use the Application for illegal activities;</p>
        <p>4.1.6. decompile, disassemble, reverse engineer, or create derivative works from the Application or parts thereof.</p>
        <p>4.2. The User can access the Application from Devices with certain characteristics specified in the description of the Application.</p>
        <p>4.3. The Application may contain restrictions on the number of available languages.</p>
        <p>4.4. The Right Holder may restrict the use of certain features of the Application for all or certain Users.</p>
        <p>4.5. The Application or certain functionality may not be available to the User at certain times or in certain territories, including for technical reasons.</p>
      </> },
      { id: "liability", title: "5. Liability", content: <>
        <p>5.1. The Application is provided “as is“. Right Holder does not guarantee that the Application meets the User's expectations, and is be provided continuously, quickly, reliably and error-free.</p>
        <p>5.2. The User carries the responsibility for:</p>
        <p>5.2.1. relevance, reliability, absence of third-party claims in relation to the provided Content;</p>
        <p>5.2.2. compliance with the laws of the country of location when using the Application. The User shall comply with the restrictions on the use of the Application, which are imposed on it by the law of the country of its location.</p>
        <p>5.3. Right holder shall not be liable for:</p>
        <p>5.3.1. specialized resources and quality of channels of public communication networks, through which the access to the Application is provided, as well as caused by interruptions in the provision of services by contractors;</p>
        <p>5.3.2. breakdowns or other malfunctions of the Device, which occurred during the use of the Application;</p>
        <p>5.3.3. consequences caused by the loss or disclosure by the User of his data required to access the Application;</p>
        <p>5.3.4. errors and/or violations related to the use of the Application and arising because of unlawful actions of third parties;</p>
        <p>5.3.5. failures and interruptions in the operation of the Application caused by force majeure. Such circumstances must be confirmed by certificates from the competent authorities not later than ten (10) working days after their commencement</p>
        <p>5.3.6. failures and interruptions in the operation of the Application caused by actions of government authorities, including law enforcement authorities, relating to seizure and/or confiscation, or otherwise preventing access to the servers of contractors hosting the Application;</p>
        <p>5.3.7. actions and payment terms set forth in the App Store.</p>
        <p>5.4. The liability of the Right Holder shall not exceed the amount of payment transferred by the User.</p>
      </> },
      { id: "disputes", title: "6. Disputes", content: <>
        <p>6.1. The Parties shall comply with the pre-trial (claim) procedure for dispute resolution.</p>
        <p>6.2. The deadline for replying to the claim is 10 (ten) business days from the date of its receipt by the recipient Party.</p>
        <p>6.3. If the dispute cannot be resolved through the claim procedure, the dispute shall be referred to court in accordance with the legislation of the Republic of Kazakhstan.</p>
      </> },
      { id: "updates", title: "7. Updates", content: <>
        <p>7.1. The Right Holder shall not be obliged to provide the User with new versions of the Application.</p>
        <p>7.2. The Right Holder shall be entitled to add or remove any features of the Application at its sole discretion with or without prior notice.</p>
        <p>7.3. The Right Holder is entitled to send a notice to the User about the need to update the Application due to the availability of a new version or to update the Application automatically.</p>
        <p>7.4. The Right Holder is entitled not to support previous versions of the Application when updates or subsequent versions of the Application appear.</p>
        <p>7.5. The Right Holder is entitled to update the Agreement at any time. The Right Holder recommends the User to re-read the Agreement. The new version of the Agreement comes into force from the moment of its posting at<a href="https://www.byteapps.tech/">:</a>  <a href="https://byteapps.super.site/desktop-organizer/terms-of-use">https://byteapps.super.site/desktop-organizer/terms-of-use</a></p>
        <p>7.6. The User shall check the Agreement for changes on his/her own.</p>
        <p>7.7. The User agrees to the changes in the Agreement if he/she continues to use the Application.</p>
      </> },
      { id: "final-provisions", title: "8. Final provisions", content: <>
        <p>8.1. The Right Holder shall process the User's personal data in order to perform the Agreement on the basis of the Policy.</p>
        <p>8.2. The Right Holder has the right to send notices to the User under the Agreement using the contact information specified by the User or to place them in the Application.</p>
        <p>8.3. The invalidity or unenforceability of one or more provisions of the Agreement, for whatever reasons, shall not affect the validity or enforceability of the remaining provisions of the Agreement.</p>
        <p>8.4. The current version of this Agreement is available to the User at: <a href="https://byteapps.super.site/desktop-organizer/terms-of-use">https://byteapps.super.site/desktop-organizer/terms-of-use</a></p>
      </> },
    ],
  },
};
