import { Nanum_Pen_Script } from 'next/font/google';

const geist = Nanum_Pen_Script({
    subsets:['latin'],
    weight: '400'
});

export default function Blog2Page() {
    return (
        <main className="p-8">
        <h2 className="text-3xl font-bold mb-4">Welcome to My Blog</h2>

        <p className={geist.className}>This is a simple blog post.</p>
        </main>
    }