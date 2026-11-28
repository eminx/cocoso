export default {
  en: {
    newReport: {
      subject: (title) => `New report submitted: ${title}`,
      text: (groupTitle, host, groupId) =>
        `A user has submitted a report with the title "${title}" in: ${host}. <br />
        Click below to go directly to the reports page to review the report:
        <br /><br />
        <a href="https://${host}/admin/reports">https://${host}/admin/reports</a>`,
    },
  },
  sv: {
    newReport: {
      subject: (title) => `Ny rapport inskickad: ${title}`,
      text: (groupTitle, host, groupId) =>
        `En användare har skickat in en rapport med titeln "${title}" i: ${host}. <br />
        Klicka nedan för att gå direkt till rapportsidan och granska rapporten:
        <br /><br />
        <a href="https://${host}/admin/reports">https://${host}/admin/reports</a>`,
    },
  },
  tr: {
    newReport: {
      subject: (title) => `Yeni bir rapor: ${title}`,
      text: (groupTitle, host, groupId) =>
        `Bir kullanıcı, ${host} dahilinde, "${title}" başlığına sahip bir rapor gönderdi. <br />
        Raporu incelemek için doğrudan raporlar sayfasına erişmek için aşağıdaki bağlantıya tıkla:
        <br /><br />
        <a href="https://${host}/admin/reports">https://${host}/admin/reports</a>`,
    },
  },
};
