import { LinkButton } from "@cloudensis/design-system/components/button";
import { Layout } from "../layout.tsx";

type Props = { title: string; message: string };

export function ErrorPage({ title, message }: Props) {
  return (
    <Layout title={title} noindex>
      <div class="error-page">
        <h1>{title}</h1>
        <p>{message}</p>
        <LinkButton href="/">トップページへ戻る</LinkButton>
      </div>
    </Layout>
  );
}
