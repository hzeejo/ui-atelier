import { Button } from '../../components';
import './Home.css';

/**
 * 시작 화면 예시. 화면은 공통 컴포넌트를 조립만 하고,
 * 이 화면에만 필요한 배치는 Home.css 에 둡니다.
 */
export function Home() {
  return (
    <main className="home">
      <section className="home__hero">
        <p className="home__eyebrow">ui-atelier</p>
        <h1 className="home__title">Figma 디자인을 React 로 다듬는 작은 작업실</h1>
        <p className="home__desc">
          컴포넌트는 Storybook 에서, 화면은 여기에서 확인해요.
        </p>
        <div className="home__actions">
          <Button size="lg">컴포넌트 보기</Button>
          <Button size="lg" variant="secondary">
            화면 보기
          </Button>
        </div>
      </section>
    </main>
  );
}
