import { withBase } from '@/lib/base'
import { useI18n } from '@/lib/i18n'
import type { Video } from '@/data/videos'
import { Reveal, SectionHeading } from './ui'

/** One vertical clip: nothing downloads until the visitor presses play */
export function VideoCard({ video }: { video: Video }) {
  const { tr } = useI18n()
  const title = tr(video.title)
  return (
    <figure className="overflow-hidden rounded-[28px] bg-navy">
      <video
        className="aspect-[9/16] w-full bg-navy object-cover"
        src={withBase(`videos/${video.file}.mp4`)}
        poster={withBase(`videos/${video.file}.jpg`)}
        controls
        playsInline
        preload="none"
        aria-label={title}
      />
      <figcaption className="p-5 text-[15px] leading-snug font-semibold text-white" dir="rtl" lang="ar">
        {video.title.ar}
      </figcaption>
    </figure>
  )
}

/** "Watch Dr. Haitham explain" — the clips for a service */
export function VideoSection({ videos, className = 'pb-20 sm:pb-28' }: { videos: Video[]; className?: string }) {
  const { t } = useI18n()
  if (!videos.length) return null
  return (
    <section className={className}>
      <div className="container-x">
        <SectionHeading label={t('videos.label')} title={t('videos.title')} sub={t('videos.sub')} />
        <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {videos.map((v, i) => (
            <Reveal key={v.file} delay={i * 0.06}>
              <VideoCard video={v} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
