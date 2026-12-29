import img1 from '../../assets/labaratory/img1.jpeg';
import img2 from '../../assets/labaratory/img2.jpeg';
import img3 from '../../assets/labaratory/img3.jpeg';
import img4 from '../../assets/labaratory/img4.jpeg';
import img5 from '../../assets/labaratory/img5.jpeg';
import img6 from '../../assets/labaratory/img6.jpeg';
import img7 from '../../assets/labaratory/img7.jpeg';
import img8 from '../../assets/labaratory/img8.jpeg';
import img9 from '../../assets/labaratory/img9.jpeg';
import img10 from '../../assets/labaratory/img10.jpeg';
import img11 from '../../assets/labaratory/img11.jpeg';
import img12 from '../../assets/labaratory/img12.jpeg';
import img13 from '../../assets/labaratory/img13.jpeg';
import img14 from '../../assets/labaratory/img14.jpeg';
import img15 from '../../assets/labaratory/img15.jpeg';
import { useTranslation } from 'react-i18next';
import MoewrFooter from '../../pages/footer';

const pageKey = 'pages.waterLaboratoryPage';
const labImages = [img1, img2, img3, img4, img5, img6, img7, img8, img9, img10, img11, img12, img13, img14, img15];
const sampleImages = ['/images/sample-locations.jpg', '/images/sample-collection.jpg', '/images/sample-preservation.jpg'];
const mandateColors = ['#122E53', '#2FA8E1', '#21C55D', '#84CC16', '#A855F7'];
const testingColors = ['#2FA8E1', '#10B981', '#F59E0B'];
const achievementColors = ['#2FA8E1', '#3B82F6', '#F59E0B', '#6366F1'];

function CardIcon({ color, type = 'water' }) {
  return (
    <div className="mx-auto mb-5 w-24 h-24 grid place-items-center" style={{ color }}>
      <svg className="w-20 h-20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        {type === 'data' ? (
          <>
            <rect x="3" y="4" width="18" height="4" rx="2" />
            <rect x="3" y="10" width="18" height="4" rx="2" />
            <rect x="3" y="16" width="18" height="4" rx="2" />
          </>
        ) : type === 'people' ? (
          <>
            <circle cx="7" cy="7" r="3" />
            <circle cx="17" cy="7" r="3" />
            <circle cx="12" cy="17" r="3" />
            <path d="M7 10v2a5 5 0 0 0 10 0v-2" />
          </>
        ) : (
          <>
            <path d="M12 2s6 7 6 11a6 6 0 0 1-12 0c0-4 6-11 6-11z" />
            <path d="M7 14h10M8.5 11h7M9.5 8h5" />
          </>
        )}
      </svg>
    </div>
  );
}

export default function WaterLabaratory() {
  const { t } = useTranslation('common');
  const overviewParagraphs = t(pageKey + '.overviewParagraphs', { returnObjects: true });
  const ministryParagraphs = t(pageKey + '.ministryServicesParagraphs', { returnObjects: true });
  const mandates = t(pageKey + '.mandates', { returnObjects: true });
  const procedures = t(pageKey + '.procedures', { returnObjects: true });
  const sampleProcedures = t(pageKey + '.sampleProcedures', { returnObjects: true });
  const testingGroups = t(pageKey + '.testingGroups', { returnObjects: true });
  const achievements = t(pageKey + '.achievements', { returnObjects: true });

  return (
    <>
      <div
        className="relative p-10 bg-cover bg-center h-52 mt-[80px]"
        style={{ backgroundImage: 'url(' + img1 + ')' }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-[#2FA8E1] to-[#0A7FB8] opacity-80"></div>
        <div className="relative flex items-center justify-center h-full">
          <h1 className="text-white text-3xl text-center font-bold">{t(pageKey + '.title')}</h1>
        </div>
      </div>

      <section className="bg-white pt-[60px] md:pt-[10px]">
        <section className="bg-white pt-[110px] md:pt-[140px]">
          <div className="grid md:grid-cols-2 items-stretch gap-6 px-5">
            <div className="w-full">
              <img
                src="https://cdn.durable.co/blocks/eYJvG1dio4oEZmSEbHWnTJTQMT2rIrzYrfuhejUBCzajto8eLLBz2vzQq8nrMyaF.jpg"
                alt={t(pageKey + '.overviewImageAlt')}
                className="w-full h-[260px] md:h-[420px] object-cover rounded-xl"
              />
            </div>
            <div className="rounded-xl bg-slate-50 p-6 md:p-10 shadow-sm">
              <h2 className="text-3xl md:text-4xl font-extrabold mb-4" style={{ color: '#122E53' }}>
                {t(pageKey + '.overviewTitle')}
              </h2>
              <div className="space-y-4 text-slate-700 leading-relaxed text-justify">
                {overviewParagraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 items-stretch gap-6 px-5 mt-10">
            <div className="rounded-xl p-6 md:p-10 text-white" style={{ backgroundColor: '#5b21b6' }}>
              <h2 className="text-3xl md:text-4xl font-extrabold mb-2">{t(pageKey + '.ministryServicesTitle')}</h2>
              <p className="text-sm md:text-base font-semibold mb-6 opacity-90">{t(pageKey + '.ministryServicesSubtitle')}</p>
              <div className="space-y-4 leading-relaxed text-justify">
                {ministryParagraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>
            </div>
            <div className="w-full">
              <img
                src="https://cdn.durable.co/blocks/2alI1p9fT4EFjTbtlTwX1Nyg7uYAOjIrfCR0QgzbaOBTVnFB717Tx50IkgHgqfsj.jpg"
                alt={t(pageKey + '.ministryServicesImageAlt')}
                className="w-full h-[260px] md:h-[420px] object-cover rounded-xl"
              />
            </div>
          </div>
        </section>

        <div className="grid md:grid-cols-2 items-stretch gap-6 px-5">
          <div className="w-full">
            <img
              src="https://cdn.durable.co/blocks/08KNhjSBs23nyNnutFSvo9l5G9IDmXa6JdDRiVgGvuszo54M3xFu8R1Jm3dBIiTv.jpg"
              alt={t(pageKey + '.externalServicesImageAlt')}
              className="w-full h-[260px] md:h-[420px] object-cover rounded-xl"
            />
          </div>
          <div className="rounded-xl bg-[#2FA8E1] text-white p-6 md:p-10">
            <h2 className="text-3xl md:text-4xl font-extrabold mb-3">{t(pageKey + '.externalServicesTitle')}</h2>
            <h3 className="text-base md:text-lg font-semibold mb-4">{t(pageKey + '.externalServicesSubtitle')}</h3>
            <p className="text-justify leading-relaxed">{t(pageKey + '.externalServicesBody')}</p>
          </div>
        </div>

        <section className="py-12">
          <div className="max-w-7xl mx-auto px-5">
            <h2 className="text-center text-3xl md:text-4xl font-extrabold mb-10" style={{ color: '#122E53' }}>
              {t(pageKey + '.mandatesTitle')}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {mandates.slice(0, 4).map((mandate, index) => (
                <div className="text-center" key={mandate.title}>
                  <CardIcon color={mandateColors[index]} type={index === 2 ? 'data' : 'water'} />
                  <h3 className="text-xl font-semibold mb-2" style={{ color: '#122E53' }}>{mandate.title}</h3>
                  <p className="text-slate-700 max-w-xs mx-auto">{mandate.description}</p>
                </div>
              ))}
            </div>
            {mandates[4] && (
              <div className="grid grid-cols-1 place-items-center mt-10">
                <div className="text-center">
                  <CardIcon color={mandateColors[4]} type="people" />
                  <h3 className="text-xl font-semibold mb-2" style={{ color: '#122E53' }}>{mandates[4].title}</h3>
                  <p className="text-slate-700 max-w-xl mx-auto">{mandates[4].description}</p>
                </div>
              </div>
            )}
          </div>
        </section>

        <section className="py-12 bg-slate-50">
          <div className="max-w-7xl mx-auto px-5">
            <h2 className="text-center text-3xl md:text-4xl font-extrabold mb-8" style={{ color: '#122E53' }}>
              {t(pageKey + '.managementTitle')}
            </h2>
            <p className="text-center text-slate-600 max-w-4xl mx-auto mb-10">{t(pageKey + '.managementIntro')}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {procedures.map((procedure) => (
                <div className="rounded-2xl bg-white border p-6" key={procedure.title}>
                  <h3 className="font-semibold text-lg mb-3" style={{ color: '#122E53' }}>{procedure.title}</h3>
                  <ul className="list-disc pl-5 text-sm text-slate-700 space-y-2">
                    {procedure.items.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-12">
          <div className="max-w-7xl mx-auto px-5">
            <h2 className="text-center text-3xl md:text-4xl font-extrabold mb-10" style={{ color: '#122E53' }}>
              {t(pageKey + '.sampleProceduresTitle')}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {sampleProcedures.map((procedure, index) => (
                <div key={procedure.title}>
                  <img src={sampleImages[index]} alt={procedure.imageAlt} className="w-full h-[220px] object-cover rounded-xl mb-4" />
                  <h3 className="text-xl font-semibold text-center mb-2" style={{ color: '#122E53' }}>{procedure.title}</h3>
                  <p className="text-center text-slate-700">{procedure.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-12 bg-slate-50">
          <div className="max-w-7xl mx-auto px-5">
            <h2 className="text-center text-3xl md:text-4xl font-extrabold mb-10" style={{ color: '#122E53' }}>
              {t(pageKey + '.testingTitle')}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              {testingGroups.map((group, index) => (
                <div className="text-center" key={group.title}>
                  <div className="mx-auto w-24 h-24 mb-5" style={{ color: testingColors[index] }}>
                    <svg className="w-24 h-24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 2s6 7 6 11a6 6 0 0 1-12 0c0-4 6-11 6-11z" />
                      <path d="M7 14h10M8.5 11h7M9.5 8h5" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-semibold mb-3" style={{ color: '#122E53' }}>{group.title}</h3>
                  <ul className="text-left inline-block text-slate-700">
                    {group.items.map((item) => <li key={item}>{'\u2022'} {item}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-12">
          <div className="max-w-7xl mx-auto px-5">
            <h2 className="text-center text-3xl md:text-4xl font-extrabold mb-10" style={{ color: '#122E53' }}>
              {t(pageKey + '.achievementsTitle')}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {achievements.map((achievement, index) => (
                <div className="rounded-2xl border p-6" key={achievement.title}>
                  <div className="w-14 h-14 rounded-xl grid place-items-center mb-4" style={{ color: achievementColors[index], backgroundColor: achievementColors[index] + '1A' }}>
                    <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 2s6 7 6 11a6 6 0 0 1-12 0c0-4 6-11 6-11z" />
                      <path d="M9 14l3-3 3 3" />
                    </svg>
                  </div>
                  <h3 className="font-semibold text-lg mb-2" style={{ color: '#122E53' }}>{achievement.title}</h3>
                  <p className="text-slate-700 text-sm leading-relaxed">{achievement.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-12 bg-slate-50">
          <div className="max-w-[1400px] mx-auto px-5">
            <h2 className="text-center text-3xl md:text-4xl font-extrabold mb-6" style={{ color: '#122E53' }}>
              {t(pageKey + '.activityPhotosTitle')}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {labImages.map((image, index) => (
                <img
                  className="w-full h-[220px] md:h-[260px] object-cover rounded-lg"
                  src={image}
                  alt={t(pageKey + '.galleryAlt', { number: index + 1 })}
                  key={image}
                />
              ))}
            </div>
          </div>
        </section>
      </section>
      <MoewrFooter />
    </>
  );
}
