import React from 'react'

const Card = ({item, handleAdd}) => {
    const {id, image, place, price, description} = item;
  return (
    <article className="group relative overflow-hidden rounded-2xl bg-white shadow-lg ring-1 ring-black/5 transition hover:shadow-xl dark:bg-zinc-900 dark:ring-white/10">
      <img
        src={image}
        alt="Paris, France — Eiffel Tower at sunset"
        className="h-56 w-full object-cover transition duration-500 group-hover:scale-105 sm:h-64"
        loading="lazy"
      />

      <div className="pointer-events-none absolute inset-x-4 top-4 flex items-center justify-between rounded-xl bg-white/70 px-3 py-2 backdrop-blur-md ring-1 ring-black/5 dark:bg-zinc-800/70 dark:ring-white/10">
        <h3 className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
         {place}
        </h3>
        <span className="rounded-lg bg-gradient-to-r from-indigo-500 to-fuchsia-500 px-2.5 py-1 text-xs font-semibold text-white shadow-sm">
          ${price}
        </span>
      </div>

      <div className="space-y-4 p-5 sm:p-6">
        <p className="line-clamp-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
          {description}
        </p>

        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-zinc-100 px-2.5 py-1 text-xs font-medium text-zinc-700 ring-1 ring-inset ring-black/5 dark:bg-zinc-800 dark:text-zinc-200 dark:ring-white/10">
            <svg
              className="h-3.5 w-3.5"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M12 12c2.21 0 4-1.79 4-4S14.21 4 12 4 8 5.79 8 8s1.79 4 4 4Zm0 2c-3.33 0-10 1.67-10 5v1h20v-1c0-3.33-6.67-5-10-5Z" />
            </svg>
            ID: {id}
          </span>

          <button onClick={() => handleAdd(item)}
           
            className="inline-flex items-center gap-2 rounded-xl border border-indigo-500/20 bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-indigo-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 dark:ring-offset-zinc-900"
          >
            Add To Cart
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M13 5l7 7-7 7v-4H4v-6h9V5z" />
            </svg>
          </button>
        </div>
      </div>
    </article>
  )
}

export default Card
