export default function TestimonialCard({ testimonial }) {
  const { quote, name, suburb, initials, rating } = testimonial

  return (
    <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100 flex flex-col">
      <div className="flex gap-0.5 mb-4">
        {Array.from({ length: rating }).map((_, i) => (
          <span key={i} className="text-cta text-lg">★</span>
        ))}
      </div>
      <p className="text-gray-700 text-sm leading-relaxed flex-1 italic">"{quote}"</p>
      <div className="flex items-center gap-3 mt-5">
        <div className="w-10 h-10 rounded-full bg-primary text-white font-bold text-sm flex items-center justify-center flex-shrink-0">
          {initials}
        </div>
        <div>
          <p className="font-semibold text-gray-900 text-sm">{name}</p>
          <p className="text-gray-500 text-xs">{suburb}</p>
        </div>
      </div>
    </div>
  )
}
