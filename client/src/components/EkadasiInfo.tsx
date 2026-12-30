import { useLocation } from "wouter";
import { Music } from "lucide-react";

const BHAJAN = "Suddha Bhakata Carana Renu";
const linkClass = "underline font-medium";

export default function EkadasiInfo({ defaultOpen = false }: { defaultOpen?: boolean }) {
    const [, setLocation] = useLocation();

    return (
        <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-900/30 border border-amber-200 dark:border-amber-800 text-sm text-amber-900 dark:text-amber-100">
            <button
                onClick={() => setLocation(`/songs?search=${encodeURIComponent(BHAJAN)}`)}
                className="flex items-center gap-2 mb-3 px-3 py-1.5 rounded-full bg-white dark:bg-gray-800 border border-amber-300 dark:border-amber-700 font-medium"
            >
                <Music className="w-4 h-4" />
                {BHAJAN}
            </button>

            <details open={defaultOpen}>
                <summary className="cursor-pointer font-bold">Ekadashi – Glories of Lord Hari</summary>
                <div className="mt-3 space-y-3 leading-relaxed [&_h5]:font-semibold [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1">
                    <section>
                        <h5>What is Ekadashi?</h5>
                        <p>The eleventh day of the moon cycle, after both the full moon (Purnima) and the new moon (Amavasya). Known as the day of Lord Hari, it is highly auspicious and suited to fasting.</p>
                    </section>

                    <section>
                        <h5>Foods to avoid</h5>
                        <ul>
                            <li>Grains, cereals, beans and pulses.</li>
                            <li>Mustard seeds (other spices are fine), and powdered asafoetida (hing), which usually contains grain.</li>
                            <li>Sesame seeds, except on Sat-tila Ekadashi.</li>
                            <li>Ingredients that may have touched grain, such as ghee used to fry puris or spices handled with floury hands.</li>
                            <li>Vishnu-prasadam containing any of these. It may be kept and honored the next day.</li>
                        </ul>
                    </section>

                    <section>
                        <h5>Levels of fasting</h5>
                        <p className="mb-1">Choose according to your age, health and lifestyle.</p>
                        <ul>
                            <li>Nirjala: no food or water. This is the real way to observe Ekadashi.</li>
                            <li>Water only.</li>
                            <li>A little fruit and milk.</li>
                            <li>Other non-grain foods (vegetables except onion and garlic, roots, nuts), once.</li>
                            <li>The same foods three times, as on a regular day.</li>
                        </ul>
                    </section>

                    <section>
                        <h5>Observing the vrata (sunrise to sunrise)</h5>
                        <ul>
                            <li>Remember the pastimes of Lord Krishna and His incarnations.</li>
                            <li>Chant the <a className={linkClass} href="https://www.iskconbangalore.org/hare-krishna-mantra/" target="_blank" rel="noreferrer">Hare Krishna maha-mantra</a> as much as possible.</li>
                            <li>Read <a className={linkClass} href="http://www.bhagavad-gita-as-it-is.org/" target="_blank" rel="noreferrer">Bhagavad-gita</a> and Srimad-Bhagavatam.</li>
                            <li>Visit a temple of Lord Vishnu or Krishna.</li>
                        </ul>
                    </section>

                    <section>
                        <h5>Purpose and benefits</h5>
                        <ul>
                            <li>The real purpose is to increase faith in and love for Krishna, by reducing bodily demands and spending the time in His service.</li>
                            <li>Fasting reduces the fat that leads to excess sleep and laziness, supporting external and internal purity.</li>
                            <li>It pleases the Supreme Personality of Godhead, and regular observance brings advancement in Krishna consciousness.</li>
                            <li>The Brahma-vaivarta Purana says one who fasts on Ekadashi is freed from all reactions to sinful activities and advances in pious life.</li>
                            <li>The Padma Purana says that even one who follows Ekadashi by trickery is absolved of all sins and very easily attains Vaikuntha.</li>
                        </ul>
                    </section>

                    <section>
                        <h5>Breaking the fast</h5>
                        <ul>
                            <li>Break it the next day after sunrise.</li>
                            <li>If you did not fast nirjala, break it by taking grains.</li>
                            <li>After a nirjala fast, you may break it with non-grain items such as milk or fruit.</li>
                        </ul>
                    </section>
                </div>
            </details>
        </div>
    );
}
