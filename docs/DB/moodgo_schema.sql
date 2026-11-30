-- =============================================================
-- MoodGo - initial schema (MySQL 8.0.16+, InnoDB, utf8mb4)
-- Generated from the textual MLD
-- =============================================================

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

DROP TABLE IF EXISTS locate_partner;
DROP TABLE IF EXISTS locate;
DROP TABLE IF EXISTS submission_payment_method;
DROP TABLE IF EXISTS favorite;
DROP TABLE IF EXISTS belong;
DROP TABLE IF EXISTS shared;
DROP TABLE IF EXISTS submission;
DROP TABLE IF EXISTS calendar_entry;
DROP TABLE IF EXISTS users_group;
DROP TABLE IF EXISTS users;
DROP TABLE IF EXISTS payment_method;
DROP TABLE IF EXISTS location;
DROP TABLE IF EXISTS activity;
DROP TABLE IF EXISTS partner;
DROP TABLE IF EXISTS api_provider;
DROP TABLE IF EXISTS role;

SET FOREIGN_KEY_CHECKS = 1;

-- -------------------------------------------------------------
-- Reference tables
-- -------------------------------------------------------------

CREATE TABLE role (
    role_id INT UNSIGNED NOT NULL AUTO_INCREMENT,
    name    VARCHAR(50)  NOT NULL,
    CONSTRAINT pk_role PRIMARY KEY (role_id),
    CONSTRAINT uq_role_name UNIQUE (name)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE api_provider (
    api_provider_id INT UNSIGNED NOT NULL AUTO_INCREMENT,
    api_url         VARCHAR(255) NOT NULL,
    name            VARCHAR(150) NOT NULL,
    code            VARCHAR(50)  NOT NULL,
    CONSTRAINT pk_api_provider PRIMARY KEY (api_provider_id),
    CONSTRAINT uq_api_provider_code UNIQUE (code)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE payment_method (
    payment_method_id INT UNSIGNED NOT NULL AUTO_INCREMENT,
    name              VARCHAR(50)  NOT NULL,
    CONSTRAINT pk_payment_method PRIMARY KEY (payment_method_id),
    CONSTRAINT uq_payment_method_name UNIQUE (name)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE location (
    location_id INT UNSIGNED  NOT NULL AUTO_INCREMENT,
    name        VARCHAR(180)  NOT NULL,
    address     VARCHAR(255)  NOT NULL,
    city        VARCHAR(100)  NOT NULL,
    latitude    DECIMAL(8,6)  NULL,
    longitude   DECIMAL(9,6)  NULL,
    CONSTRAINT pk_location PRIMARY KEY (location_id),
    CONSTRAINT ck_location_latitude  CHECK (latitude  BETWEEN -90  AND 90),
    CONSTRAINT ck_location_longitude CHECK (longitude BETWEEN -180 AND 180)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -------------------------------------------------------------
-- Partner / activity
-- -------------------------------------------------------------

CREATE TABLE partner (
    partner_id    INT UNSIGNED NOT NULL AUTO_INCREMENT,
    partner_name  VARCHAR(50)  NOT NULL,
    contract      VARCHAR(50)  NULL,
    siret         CHAR(14)     NOT NULL,
    email_contact VARCHAR(255) NOT NULL,
    type          VARCHAR(100) NULL,
    validate_at   DATETIME     NULL,
    created_at    DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at    DATETIME     NULL ON UPDATE CURRENT_TIMESTAMP,
    deleted_at    DATETIME     NULL,
    CONSTRAINT pk_partner PRIMARY KEY (partner_id),
    CONSTRAINT uq_partner_siret UNIQUE (siret),
    CONSTRAINT ck_partner_siret CHECK (siret REGEXP '^[0-9]{14}$')
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE activity (
    activity_id       INT UNSIGNED NOT NULL AUTO_INCREMENT,
    status            ENUM('OPEN', 'PAST', 'CANCELED') NOT NULL DEFAULT 'OPEN',
    external_id       VARCHAR(255) NOT NULL,
    status_checked_at DATETIME     NULL,
    status_changed_at DATETIME     NULL,
    api_provider_id   INT UNSIGNED NOT NULL,
    CONSTRAINT pk_activity PRIMARY KEY (activity_id),
    -- one external id is unique per provider
    CONSTRAINT uq_activity_provider_external UNIQUE (api_provider_id, external_id),
    CONSTRAINT fk_activity_api_provider FOREIGN KEY (api_provider_id)
        REFERENCES api_provider (api_provider_id)
        ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -------------------------------------------------------------
-- Users
-- -------------------------------------------------------------

CREATE TABLE users (
    user_id          INT UNSIGNED NOT NULL AUTO_INCREMENT,
    email            VARCHAR(255) NOT NULL,
    username         VARCHAR(32)  NOT NULL,
    age_confirmed_at DATE         NULL,
    password         VARCHAR(255) NULL,      -- NULL allowed for Google-only accounts (to confirm)
    profile_img      VARCHAR(255) NULL,
    google_id        VARCHAR(255) NULL,
    verify_at        DATETIME     NULL,
    created_at       DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at       DATETIME     NULL ON UPDATE CURRENT_TIMESTAMP,
    deleted_at       DATETIME     NULL,
    partner_id       INT UNSIGNED NULL,      -- #partner_id* (optional)
    role_id          INT UNSIGNED NOT NULL,
    CONSTRAINT pk_users PRIMARY KEY (user_id),
    CONSTRAINT uq_users_email     UNIQUE (email),
    CONSTRAINT uq_users_username  UNIQUE (username),
    CONSTRAINT uq_users_google_id UNIQUE (google_id), -- multiple NULLs allowed in MySQL
    CONSTRAINT ck_users_auth CHECK (password IS NOT NULL OR google_id IS NOT NULL),
    CONSTRAINT fk_users_partner FOREIGN KEY (partner_id)
        REFERENCES partner (partner_id)
        ON UPDATE CASCADE ON DELETE SET NULL,
    CONSTRAINT fk_users_role FOREIGN KEY (role_id)
        REFERENCES role (role_id)
        ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE users_group (
    users_group_id INT UNSIGNED NOT NULL AUTO_INCREMENT,
    name           VARCHAR(50)  NOT NULL,
    color          ENUM('BLUE', 'RED', 'YELLOW', 'GREEN', 'WHITE', 'GREY') NOT NULL DEFAULT 'BLUE',
    description    VARCHAR(255) NULL,
    created_at     DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
    deleted_at     DATETIME     NULL,
    updated_at     DATETIME     NULL ON UPDATE CURRENT_TIMESTAMP,
    user_id        INT UNSIGNED NOT NULL,    -- group owner
    CONSTRAINT pk_users_group PRIMARY KEY (users_group_id),
    CONSTRAINT fk_users_group_owner FOREIGN KEY (user_id)
        REFERENCES users (user_id)
        ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE calendar_entry (
    calendar_entry_id INT UNSIGNED NOT NULL AUTO_INCREMENT,
    created_at        DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
    deleted_at        DATETIME     NULL,
    updated_at        DATETIME     NULL ON UPDATE CURRENT_TIMESTAMP,
    start_at          DATETIME     NOT NULL,
    end_at            DATETIME     NULL,
    location          VARCHAR(180) NULL,
    color             ENUM('BLUE', 'RED', 'YELLOW', 'GREEN', 'WHITE', 'GREY') NOT NULL DEFAULT 'BLUE',
    description       VARCHAR(255) NULL,
    user_id           INT UNSIGNED NOT NULL,
    activity_id       INT UNSIGNED NOT NULL,
    CONSTRAINT pk_calendar_entry PRIMARY KEY (calendar_entry_id),
    CONSTRAINT ck_calendar_entry_dates CHECK (end_at IS NULL OR end_at >= start_at),
    CONSTRAINT fk_calendar_entry_user FOREIGN KEY (user_id)
        REFERENCES users (user_id)
        ON UPDATE CASCADE ON DELETE RESTRICT,
    CONSTRAINT fk_calendar_entry_activity FOREIGN KEY (activity_id)
        REFERENCES activity (activity_id)
        ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE submission (
    submission_id  INT UNSIGNED NOT NULL AUTO_INCREMENT,
    name           VARCHAR(50)  NOT NULL,
    description    VARCHAR(255) NULL,
    start_at       DATETIME     NOT NULL,
    end_at         DATETIME     NULL,
    status         ENUM('DRAFT', 'SUBMITED', 'VALIDATED', 'CANCELED') NOT NULL DEFAULT 'DRAFT',
    created_at     DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
    disable_access BOOLEAN      NOT NULL DEFAULT FALSE,
    partner_id     INT UNSIGNED NOT NULL,
    CONSTRAINT pk_submission PRIMARY KEY (submission_id),
    CONSTRAINT ck_submission_dates CHECK (end_at IS NULL OR end_at >= start_at),
    CONSTRAINT fk_submission_partner FOREIGN KEY (partner_id)
        REFERENCES partner (partner_id)
        ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -------------------------------------------------------------
-- Association tables
-- -------------------------------------------------------------

CREATE TABLE shared (
    users_group_id    INT UNSIGNED NOT NULL,
    calendar_entry_id INT UNSIGNED NOT NULL,
    CONSTRAINT pk_shared PRIMARY KEY (users_group_id, calendar_entry_id),
    CONSTRAINT fk_shared_group FOREIGN KEY (users_group_id)
        REFERENCES users_group (users_group_id)
        ON UPDATE CASCADE ON DELETE CASCADE,
    CONSTRAINT fk_shared_calendar_entry FOREIGN KEY (calendar_entry_id)
        REFERENCES calendar_entry (calendar_entry_id)
        ON UPDATE CASCADE ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE belong (
    user_id        INT UNSIGNED NOT NULL,
    users_group_id INT UNSIGNED NOT NULL,
    CONSTRAINT pk_belong PRIMARY KEY (user_id, users_group_id),
    CONSTRAINT fk_belong_user FOREIGN KEY (user_id)
        REFERENCES users (user_id)
        ON UPDATE CASCADE ON DELETE CASCADE,
    CONSTRAINT fk_belong_group FOREIGN KEY (users_group_id)
        REFERENCES users_group (users_group_id)
        ON UPDATE CASCADE ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE favorite (
    user_id     INT UNSIGNED NOT NULL,
    activity_id INT UNSIGNED NOT NULL,
    created_at  DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at  DATETIME     NULL ON UPDATE CURRENT_TIMESTAMP,
    deleted_at  DATETIME     NULL,
    CONSTRAINT pk_favorite PRIMARY KEY (user_id, activity_id),
    CONSTRAINT fk_favorite_user FOREIGN KEY (user_id)
        REFERENCES users (user_id)
        ON UPDATE CASCADE ON DELETE CASCADE,
    CONSTRAINT fk_favorite_activity FOREIGN KEY (activity_id)
        REFERENCES activity (activity_id)
        ON UPDATE CASCADE ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE submission_payment_method (
    submission_id     INT UNSIGNED NOT NULL,
    payment_method_id INT UNSIGNED NOT NULL,
    CONSTRAINT pk_submission_payment_method PRIMARY KEY (submission_id, payment_method_id),
    CONSTRAINT fk_spm_submission FOREIGN KEY (submission_id)
        REFERENCES submission (submission_id)
        ON UPDATE CASCADE ON DELETE CASCADE,
    CONSTRAINT fk_spm_payment_method FOREIGN KEY (payment_method_id)
        REFERENCES payment_method (payment_method_id)
        ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE locate (
    submission_id INT UNSIGNED NOT NULL,
    location_id   INT UNSIGNED NOT NULL,
    CONSTRAINT pk_locate PRIMARY KEY (submission_id, location_id),
    CONSTRAINT fk_locate_submission FOREIGN KEY (submission_id)
        REFERENCES submission (submission_id)
        ON UPDATE CASCADE ON DELETE CASCADE,
    CONSTRAINT fk_locate_location FOREIGN KEY (location_id)
        REFERENCES location (location_id)
        ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE locate_partner (
    partner_id  INT UNSIGNED NOT NULL,
    location_id INT UNSIGNED NOT NULL,
    CONSTRAINT pk_locate_partner PRIMARY KEY (partner_id, location_id),
    CONSTRAINT fk_locate_partner_partner FOREIGN KEY (partner_id)
        REFERENCES partner (partner_id)
        ON UPDATE CASCADE ON DELETE CASCADE,
    CONSTRAINT fk_locate_partner_location FOREIGN KEY (location_id)
        REFERENCES location (location_id)
        ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
