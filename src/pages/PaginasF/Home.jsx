import "../../App.css";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div>
      <header>
        <div className="caixaLogo">
          <img src="/imagens/qped.100.png" className="logo" />
          <p>U.Q.P.E.D</p>
        </div>
        <div className="botoesContainer">
          <Link to="/src/pages/cadastro">sing-up</Link>
          <Link to="/src/pages/Login">login</Link>
        </div>
      </header>

      <div className="container">
        <div className="text1">
          <p>
            Lorem ipsum dolor sit amet. Et voluptatibus dolorum qui officia nemo
            quo voluptates magni et deserunt optio. Hic alias dolorem est
            exercitationem enim et internos consequuntur et necessitatibus
            internos et suscipit omnis et facilis nihil ab impedit odio. Nam
            exercitationem perferendis qui vitae iste aut quia laboriosam aut
            quidem neque ut saepe omnis vel officia autem. Quo dolor laudantium
            sed reprehenderit repellendus ut voluptatem numquam? Vel dicta iure
            et nihil quibusdam rem dolores mollitia est omnis aperiam est labore
            saepe. Et culpa rerum cum animi ratione et amet numquam. Non
            voluptatibus tempore ut voluptas dolorum ad facere laboriosam qui
            sequi deleniti!
          </p>
          <p>
            Lorem ipsum dolor sit amet. Ut rerum rerum vel odio Quis ut nobis
            doloribus. Rem vero enim sed enim totam est delectus doloribus qui
            voluptas galisum a nisi laboriosam. Ut ullam dicta ad libero
            distinctio sed quos quisquam vel nisi officia in consequatur quia
            aut voluptatem repellendus. Ut dolore maiores ut distinctio dolores
            aut commodi earum quo voluptas enim ad dicta eaque? Et ipsa magnam
            et impedit magni ut sint aperiam cum voluptates quis ad
            necessitatibus galisum. Non autem enim vel dolor reprehenderit vel
            ratione delectus 33 neque voluptatem et delectus quos. Est aperiam
            deleniti qui possimus optio in aperiam necessitatibus. Et
            perferendis natus aut quia internos ut aperiam modi in harum facilis
            aut labore quisquam aut dolor quae et voluptatem accusamus. Eum quas
            neque ut expedita quia et nostrum corrupti aut odit tenetur a
            architecto quibusdam ut quos doloribus. Ut animi cumque et galisum
            odio aut provident sint et beatae modi sed consequatur tenetur. Ut
            perspiciatis temporibus et reiciendis possimus ut aperiam fugit aut
            reprehenderit beatae qui dolorem consequuntur.
          </p>
        </div>
        <div className="caixaImg">
          <h2>quem somos?</h2>
          <img src="/imagens/policia_2.jpeg" className="imagem1" />
          <Link>ver presos</Link>
        </div>
      </div>
    </div>
  );
}