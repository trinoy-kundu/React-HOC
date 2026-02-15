import withCounter from "./HOC/withCounter";

const clickCounter = (props) => {
    const {count, incrementCount} = props;

    return (
        <div>
            <button type="button" onClick={incrementCount}>
                Clicked {count} times
            </button>
        </div>
    )
}

export default withCounter(clickCounter);