// The only file that changes per install. Moving from GitHub Pages to Azure Static Web Apps = change siteUrl
// here and add the new address as a redirect URI in the Entra app registration. Nothing here is secret:
// the IDs only identify the app; the cost data stays in SharePoint behind Microsoft sign-in.
window.MARGIN_TOOL_CONFIG = {
  dataSource: 'sharepoint',      // 'sharepoint' in production; 'local' = private test files, no sign-in
  tenantId: '65415205-e717-4a9f-97b0-34a65114eead',                  // Entra: Directory (tenant) ID
  clientId: '4f8ca402-b302-41b4-a404-1e617b0ad27c',                  // Entra: Application (client) ID of the (Latch) app registration
  siteUrl: 'https://gunnar9999.github.io/margin-tool/',                   // https://<github-user>.github.io/margin-tool/ (must equal the SPA redirect URI, trailing slash included)
  sharePointSite: 'https://renaissancewd.sharepoint.com/sites/CMCompTool',   // the site's address
  dataFolder: 'MarginTool',      // folder in that site's Documents library that holds the data files
  reviewerEmail: 'ghansen@renaissancewd.com',             // where Request review / Send multipliers emails go
  adminEmails: ['ghansen@renaissancewd.com'],               // sign-in names that see the Admin link (the folder's SharePoint permissions do the real gating)
  privateDataPath: 'private/'    // local mode only: folder with the data files (never published)
};
