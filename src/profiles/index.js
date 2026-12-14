import { profile as kishan } from "../profile.js"
import { profile as template } from "./template.js"

const profiles = { kishan, template }

export function getProfile(slug) {
  return Object.hasOwn(profiles, slug) ? profiles[slug] : kishan
}