import { useState } from "react";
import Modal from "../components/modal";
import Button from "../components/Button";

function ModalPage(){
    const [showModal, setShowModal] = useState(false);

    const handleClick = () => {
        setShowModal(true);
    }

    const handleClose = () => {
        setShowModal(false);
    }
    const actionBar = <Button onClick={handleClose} primary>I Accept</Button>
    const modal = <Modal onClose={handleClose} actionBar={actionBar}>
        <p>Here is an important agreement fro you to accept</p>
        </Modal>

    return (
      <div>
        <Button primary onClick={handleClick}>Open Modal</Button>
        {showModal && modal}
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum tincidunt lectus at nibh mattis scelerisque. Nam porttitor massa vitae risus iaculis condimentum. Vivamus sagittis lacus ex, sodales tempor risus sodales nec. Morbi quis vulputate ligula. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi a pharetra purus, id consectetur massa. Etiam malesuada nibh a tellus luctus varius. Phasellus eget aliquam felis. Sed interdum, nisl at congue bibendum, enim risus accumsan nibh, vitae faucibus velit neque eu lacus. Donec non molestie justo, sed dictum massa. Donec eget risus porta, iaculis lectus vitae, euismod augue. Nunc rhoncus, purus sit amet luctus eleifend, ex sapien mollis nunc, in tristique enim eros vitae erat.</p>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum tincidunt lectus at nibh mattis scelerisque. Nam porttitor massa vitae risus iaculis condimentum. Vivamus sagittis lacus ex, sodales tempor risus sodales nec. Morbi quis vulputate ligula. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi a pharetra purus, id consectetur massa. Etiam malesuada nibh a tellus luctus varius. Phasellus eget aliquam felis. Sed interdum, nisl at congue bibendum, enim risus accumsan nibh, vitae faucibus velit neque eu lacus. Donec non molestie justo, sed dictum massa. Donec eget risus porta, iaculis lectus vitae, euismod augue. Nunc rhoncus, purus sit amet luctus eleifend, ex sapien mollis nunc, in tristique enim eros vitae erat.</p>

        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum tincidunt lectus at nibh mattis scelerisque. Nam porttitor massa vitae risus iaculis condimentum. Vivamus sagittis lacus ex, sodales tempor risus sodales nec. Morbi quis vulputate ligula. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi a pharetra purus, id consectetur massa. Etiam malesuada nibh a tellus luctus varius. Phasellus eget aliquam felis. Sed interdum, nisl at congue bibendum, enim risus accumsan nibh, vitae faucibus velit neque eu lacus. Donec non molestie justo, sed dictum massa. Donec eget risus porta, iaculis lectus vitae, euismod augue. Nunc rhoncus, purus sit amet luctus eleifend, ex sapien mollis nunc, in tristique enim eros vitae erat.</p>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum tincidunt lectus at nibh mattis scelerisque. Nam porttitor massa vitae risus iaculis condimentum. Vivamus sagittis lacus ex, sodales tempor risus sodales nec. Morbi quis vulputate ligula. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi a pharetra purus, id consectetur massa. Etiam malesuada nibh a tellus luctus varius. Phasellus eget aliquam felis. Sed interdum, nisl at congue bibendum, enim risus accumsan nibh, vitae faucibus velit neque eu lacus. Donec non molestie justo, sed dictum massa. Donec eget risus porta, iaculis lectus vitae, euismod augue. Nunc rhoncus, purus sit amet luctus eleifend, ex sapien mollis nunc, in tristique enim eros vitae erat.</p>
        
        
      </div>
    )
}
export default ModalPage; 