import type { ImgHTMLAttributes } from "react";

const FALLBACK_RECIPE_IMAGE = "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=85";

type Props = Omit<ImgHTMLAttributes<HTMLImageElement>, "src"> & { src: string };

export function RecipeImage({ src, ...props }: Props) {
  return (
    <img
      {...props}
      src={src}
      onError={(event) => {
        const image = event.currentTarget;
        if (image.src !== FALLBACK_RECIPE_IMAGE) image.src = FALLBACK_RECIPE_IMAGE;
      }}
    />
  );
}