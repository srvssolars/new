-- Extend SEO settings with crawl, verification and social metadata fields.
ALTER TABLE `SeoSetting`
    ADD COLUMN `robotsMeta` VARCHAR(100) NULL,
    ADD COLUMN `googleSiteVerification` VARCHAR(255) NULL,
    ADD COLUMN `twitterHandle` VARCHAR(100) NULL;
