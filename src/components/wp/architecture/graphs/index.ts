import type { ArchitectureGraph } from "../types";
import { talentyzArchitecture, talentyzDataModel } from "./talentyz";
import { igamezArchitecture, igamezDataModel } from "./igamez";
import { mcdArchitecture, mcdDataModel } from "./mon-constat-digital";
import { patchproofArchitecture, patchproofDataModel } from "./patchproof";
import { alzcareArchitecture, alzcareDataModel } from "./alzcare";
import { prooflineArchitecture, prooflineDataModel } from "./proofline";
import { palmorreryArchitecture, palmorreryDataModel } from "./palmorrery";
import { roleminerArchitecture, roleminerDataModel } from "./roleminer";

/** Diagrams that articles can embed with data-props='{"graph": "<id>"}' */
export const architectureGraphs: Record<string, ArchitectureGraph> = {
  [talentyzArchitecture.id]: talentyzArchitecture,
  [talentyzDataModel.id]: talentyzDataModel,
  [igamezArchitecture.id]: igamezArchitecture,
  [igamezDataModel.id]: igamezDataModel,
  [mcdArchitecture.id]: mcdArchitecture,
  [mcdDataModel.id]: mcdDataModel,
  [patchproofArchitecture.id]: patchproofArchitecture,
  [patchproofDataModel.id]: patchproofDataModel,
  [prooflineArchitecture.id]: prooflineArchitecture,
  [prooflineDataModel.id]: prooflineDataModel,
  [palmorreryArchitecture.id]: palmorreryArchitecture,
  [palmorreryDataModel.id]: palmorreryDataModel,
  [roleminerArchitecture.id]: roleminerArchitecture,
  [roleminerDataModel.id]: roleminerDataModel,
  [alzcareArchitecture.id]: alzcareArchitecture,
  [alzcareDataModel.id]: alzcareDataModel,
};
