import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';

const PINK = '#ffb7ce';
const YELLOW = '#fff9c4';

export function setupStoryBackdrop(page, backdrop) {
    if (!page || !backdrop) return () => {};

    const sections = [...page.querySelectorAll(':scope > .story-section')];
    if (!sections.length) return () => {};

    const context = gsap.context(() => {
        // This initial set also lets context.revert() restore the CSS fallback.
        gsap.set(backdrop, { opacity: 1, backgroundColor: PINK });
        const setColor = gsap.quickSetter(backdrop, 'backgroundColor');
        const storyColor = gsap.utils.interpolate(PINK, YELLOW);
        let stops = [];
        let lastColor = PINK;

        function measure() {
            const scroll = window.scrollY;
            const viewport = window.innerHeight;
            const scenes = sections.map(section => {
                const rect = section.getBoundingClientRect();
                const top = rect.top + scroll;
                return {
                    top,
                    center: top + rect.height / 2 - viewport / 2,
                    start: top + rect.height * 0.1 - viewport / 2,
                    end: top + rect.height * 0.9 - viewport / 2,
                    finale: section.classList.contains('final-section'),
                };
            });
            const first = scenes[0].center;
            const last = scenes.at(-1);
            // Reach yellow as the finale enters, then return to its original pink.
            const yellowAt = last.finale ? last.top - viewport : last.center;
            const span = Math.max(1, yellowAt - first);
            const points = [];

            scenes.forEach((scene, index) => {
                if (scene.finale && index > 0 && yellowAt > scenes[index - 1].end) {
                    points.push({ at: yellowAt, color: YELLOW });
                }
                const progress = gsap.utils.clamp(0, 1, (scene.center - first) / span);
                const color = scene.finale ? PINK : storyColor(progress);
                points.push({ at: scene.start, color }, { at: scene.end, color });
            });

            stops = points.map((point, index) => {
                const next = points[index + 1] || point;
                return {
                    ...point,
                    until: next.at,
                    mix: point.color === next.color
                        ? () => point.color
                        : gsap.utils.interpolate(point.color, next.color),
                };
            });
        }

        function paint(scroll) {
            if (!stops.length) return;
            let color = stops[0].color;
            for (const stop of stops) {
                if (scroll < stop.at) break;
                color = stop.color;
                if (scroll < stop.until) {
                    color = stop.mix((scroll - stop.at) / (stop.until - stop.at));
                    break;
                }
            }
            if (color !== lastColor) {
                setColor(color);
                lastColor = color;
            }
        }

        ScrollTrigger.create({
            trigger: page,
            start: 0,
            end: () => Math.max(1, ScrollTrigger.maxScroll(window)),
            refreshPriority: -10,
            onRefresh: self => {
                measure();
                paint(self.scroll());
            },
            onUpdate: self => paint(self.scroll()),
        });
    }, page);

    return () => context.revert();
}
