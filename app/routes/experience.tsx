import { Card } from 'primereact/card';
import { Tag } from 'primereact/tag';
import { Timeline } from 'primereact/timeline';

export default function Experience() {
    const timelineEvents = [
        {
            order: Number.MAX_SAFE_INTEGER,
            date: "Present",
            title: "",
        },
        {
            order: 20,
            // status: "GoSolutions",
            date: "2024",
            title: "Senior Engineer, GoSolutions",
        },
        {
            order: 3,
            // status: "",
            date: "2021",
            title: "B.S. University of Michigan - Flint",
        },
        {
            order: 5,
            // status: "Pioneer",
            date: "2021",
            title: "Software Engineer, Pioneer State Mutual",
        },
        {
            order: 10,
            // status: "GeorgiaTech",
            date: "2024",
            title: "Graduate Coursework Georgia Tech",
        },
    ];

      // prepare sorted + summarized timeline data (do not mutate original)
    const compactTimeline = [...timelineEvents]
    .sort((a, b) => a.order - b.order);

    return (
        <main>
            <section id="experience">
                <h3 className="text-2xl font-semibold mb-4">Experience Snapshot</h3>
                <Timeline id="experience-timeline" value={compactTimeline} layout="horizontal" opposite={(item) => item.title} content={(item) => item.date} />
                <aside>
                    <Card title="Technologies">
                        <div className="flex flex-wrap gap-3">
                        <Tag value="Rust" />
                        <Tag value=".NET" />
                        <Tag value="Vue" />
                        <Tag value="Tauri" />
                        </div>
                    </Card>
                </aside>
            </section>
        </main>
    );
}
