import StarRating from '../ui/StarRating';

function getAvatarSrc(avatar) {
  if (!avatar) return null;
  if (avatar.startsWith('http') || avatar.startsWith(`${process.env.PUBLIC_URL}`)) {
    return avatar;
  }
  return `${process.env.PUBLIC_URL}${avatar}`;
}

function TestimonialCard({ testimonial }) {
  const avatarSrc = getAvatarSrc(testimonial.avatar);

  return (
    <article className="flex gap-4 rounded-xl bg-brand-gray-100 p-6 transition-shadow duration-300 hover:shadow-sm md:gap-6 md:p-8">
      <div className="h-16 w-16 shrink-0 overflow-hidden rounded-lg md:h-20 md:w-20">
        {avatarSrc ? (
          <img
            src={avatarSrc}
            alt={testimonial.name}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gray-300 text-lg font-semibold text-gray-600">
            {testimonial.name.charAt(0)}
          </div>
        )}
      </div>

      <div className="min-w-0 flex-1">
        <h3 className="text-base font-semibold text-black md:text-lg">
          {testimonial.name}
        </h3>
        <div className="mt-1">
          <StarRating rating={testimonial.rating} />
        </div>
        <p className="mt-3 text-sm leading-relaxed text-gray-600 md:text-base">
          {testimonial.text}
        </p>
      </div>
    </article>
  );
}

export default TestimonialCard;
