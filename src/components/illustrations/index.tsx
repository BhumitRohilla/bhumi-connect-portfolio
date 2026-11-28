import type { IllustrationKind } from "@/data/projects";
import { IllArchive } from "./IllArchive";
import { IllCity } from "./IllCity";
import { IllLearn } from "./IllLearn";
import { IllMail } from "./IllMail";

const byKind = {
  learn: IllLearn,
  mail: IllMail,
  archive: IllArchive,
  city: IllCity,
};

export const Illustration = ({ kind }: { kind: IllustrationKind }) => {
  const Component = byKind[kind];
  return <Component />;
};
