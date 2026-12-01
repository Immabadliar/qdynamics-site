# Quadruple Dynamics website

Static HTML for quadrupledynamics.com. The repository root is the site root. No build or dependencies are required.

## Deploy from GitHub

1. In Hostinger hPanel, open **Websites**, choose **Manage site** for quadrupledynamics.com, then open **Advanced → Git**.
2. Connect GitHub and grant Hostinger access to the `quadrupledynamics-site` repository.
3. Select the repository, choose branch `main`, set the root directory to `public_html`, and click **Deploy**.
4. In the Git overview, verify that **Auto-deployment** is on. If hPanel provides a webhook URL and asks you to add it manually, paste it into **GitHub → Repository Settings → Webhooks → Add webhook** and use the push event with any settings specified by Hostinger.

[Hostinger’s Git deployment guide](https://www.hostinger.com/support/1583302-how-to-deploy-a-git-repository-in-hostinger/)

## Upload manually

In hPanel’s File Manager, upload the root HTML pages, the entire `assets/` directory, `robots.txt`, `sitemap.xml` and `.htaccess` directly into `public_html`. Include the hidden `.htaccess` file so missing URLs serve the custom 404 page. Open the homepage and a missing URL after uploading.

## Edit the site

- Edit the root HTML files for copy. Shared styles are in `assets/style.css` and mobile navigation is in `assets/site.js`.
- To update the contact email, replace `contact@quadrupledynamics.com` throughout the HTML files, including the mailto links and the homepage Organization metadata.
- To change the Klaviyo form ID, replace `klaviyo-form-RJf2F8` on the homepage, the Nomad One page and in the stylesheet. For a different Klaviyo account, replace the loader script on every page with the one from that account. Preserve the initializer provided by Klaviyo.

## Klaviyo form editor

- Use one email field and Manrope or the inherited font.
- Set the button to fully rounded, with a `#2563EB` background and white text.
- Set the field border to `#D3DAEA` with a radius of about 12px.
- Set text to `#101828` and the form background to transparent or `#F5F8FF`.
- Set the success message to “You're on the list. We'll email you product updates.”
- Publish the embed in Klaviyo and confirm it appears on both pages on the live domain.
