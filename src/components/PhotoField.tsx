"use client";

const FOUR_MB = 4 * 1024 * 1024;

export default function PhotoField({ isRequired }: { isRequired: boolean }) {
  return (
    <label className="block font-semibold">
      Photo
      {!isRequired && <span className="font-normal text-soft"> (optional)</span>}
      <span className="block text-sm font-normal text-soft">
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
        className="box mt-1.5 py-3 font-normal"
      />
    </label>
  );
}
