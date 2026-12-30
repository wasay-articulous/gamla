"use client";

const FOUR_MB = 4 * 1024 * 1024;

export default function PhotoField({ isRequired }: { isRequired: boolean }) {
  return (
    <label className="block text-lg font-semibold">
      Photo
      <span className="block text-base font-normal">
        JPG, PNG or WebP, up to 4 MB. It is cut to a square.
        {!isRequired && " Leave empty to keep the current photo."}
      </span>
      <input
        type="file"
        name="photo"
        accept="image/jpeg,image/png,image/webp"
        required={isRequired}
        onChange={(event) => {
          const file = event.target.files?.[0];
          // The browser shows this message and will not send the form.
          event.target.setCustomValidity(
            file && file.size > FOUR_MB ? "This photo is over 4 MB. Choose a smaller one." : "",
          );
        }}
        className="mt-1 block w-full border-2 border-ink bg-wall p-2 font-normal"
      />
    </label>
  );
}
