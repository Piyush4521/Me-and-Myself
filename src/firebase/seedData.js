import {
  defaultBlogDraft,
  defaultFocusState,
  defaultProfile,
} from "../data/constants";
import { buildRoadmapItems } from "../data/roadmapBlueprint";

export const APP_SCHEMA_VERSION = 2;

export const documentSeeds = {
  "profiles/main": defaultProfile,
  "focusStates/main": defaultFocusState,
  "drafts/blog": defaultBlogDraft,
};

export const collectionSeeds = {
  roadmapItems: buildRoadmapItems(),
};
