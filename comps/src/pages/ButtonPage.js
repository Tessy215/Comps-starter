import Button from "../components/Button";
import {GoBell,GoCloudDownload,GoDatabase} from "react-icons/go"

function ButtonPage () {
    return (
      <div>
        <div>
          <Button primary><GoBell/>Click me</Button>
        </div>
        <div>
            <Button><GoDatabase/>me</Button>
        </div>
        <div>
            <Button danger outlineQ>buy now </Button>
        </div>
        <div>
            <Button><GoCloudDownload/>see more</Button>
        </div>
      </div>
    )
    
}

export default ButtonPage;