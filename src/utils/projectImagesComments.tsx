import { captionIn, projectGallery } from "@/utils/projects";

/** Caption of a gallery screenshot, in the visitor's language */
export const getProjectImageComments = (project: string, imageName: string, lang?: string | null) => {
    const img = projectGallery[project]?.find((i) => i.src.split("/").pop() === imageName);
    return img ? captionIn(img, lang) : null;
};
