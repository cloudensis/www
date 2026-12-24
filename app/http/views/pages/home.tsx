import { company, services } from "../../../lib/const.ts";
import { Layout } from "../layout.tsx";

export function HomePage() {
  return (
    <Layout>
      <div class="home-page">
        <div>
          <h1>
            よりシンプルで
            <br />
            より価値を生むソフトウェア
          </h1>
          <p class="lead">
            AIによって、ソフトウェアは誰でも作れるようになりました。
            いま、エンジニアの仕事は「何を作るか」ではなく「何を作らないか」を決めることです。
            よりシンプルで保守しやすく、事業価値を生み続ける実装は何か。
            それを見極める力が、エンジニアの価値だと考えています。
          </p>
        </div>

        <section id="services">
          <h2>事業内容</h2>
          <div class="services">
            {services.map(({ name, description }) => (
              <div>
                <h3>{name}</h3>
                <p>{description}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="company">
          <h2>会社概要</h2>
          <dl class="company">
            <dt>会社名</dt>
            <dd>{company.name}</dd>
            <dt>設立</dt>
            <dd>
              {company.establishedOn.toLocaleDateString("ja-JP", {
                dateStyle: "long",
                timeZone: "Asia/Tokyo",
              })}
            </dd>
            <dt>本社所在地</dt>
            <dd>
              <p>〒{company.postalCode}</p>
              <p>{company.address}</p>
            </dd>
          </dl>
        </section>
      </div>
    </Layout>
  );
}
