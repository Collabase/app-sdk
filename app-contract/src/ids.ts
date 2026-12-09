import { z } from "zod";

export const APP_ID_PATTERN = /^[a-z0-9]+(-[a-z0-9]+)*\.[a-z0-9]+(-[a-z0-9]+)*$/;
export const SLUG_PATTERN = /^[a-z][a-z0-9]*(-[a-z0-9]+)*$/;
export const KEBAB_NAME_PATTERN = /^[a-z0-9]+(-[a-z0-9]+)*$/;
export const SEMVER_PATTERN = /^\d+\.\d+\.\d+(-[0-9A-Za-z.-]+)?$/;
export const I18N_KEY_PATTERN = /^[A-Za-z0-9_.-]{1,120}$/;
export const HOST_PATTERN = /^(\*\.)?([a-z0-9-]+\.)+[a-z]{2,}$/;
export const FUNCTION_NAME_PATTERN = /^[a-z][A-Za-z0-9]{0,63}$/;
export const FIELD_NAME_PATTERN = /^[a-z][A-Za-z0-9]{0,39}$/;
export const SETTINGS_KEY_PATTERN = /^[a-zA-Z][A-Za-z0-9_]{0,39}$/;

export const APP_ID_MAX_LENGTH = 64;
export const SLUG_MIN_LENGTH = 3;
export const SLUG_MAX_LENGTH = 40;

export const appIdSchema = z.string().max(APP_ID_MAX_LENGTH).regex(APP_ID_PATTERN);
export const slugSchema = z.string().min(SLUG_MIN_LENGTH).max(SLUG_MAX_LENGTH).regex(SLUG_PATTERN);
export const semverSchema = z.string().regex(SEMVER_PATTERN);
export const i18nKeySchema = z.string().regex(I18N_KEY_PATTERN);
export const hostSchema = z.string().regex(HOST_PATTERN);
export const functionNameSchema = z.string().regex(FUNCTION_NAME_PATTERN);
export const kebabNameSchema = z.string().min(1).max(40).regex(KEBAB_NAME_PATTERN);
export const fieldNameSchema = z.string().regex(FIELD_NAME_PATTERN);
