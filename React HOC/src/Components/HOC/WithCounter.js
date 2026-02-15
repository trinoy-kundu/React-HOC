import React from "react";

const withCounter = (OrginalComponent) => {

        class NewComponent extends React.Component {
            state = {
                count: 0,
            };

            increamentCount = () => {
                this.setState((prevState) => {
                    ({count: prevState.count + 1})
                });
            };

            render() {
                const {count} = this.state;
                return<OrginalComponent count = {count} increamentCount = {this.increamentCount}/>
                
            }
        }
        return NewComponent;
}

export default withCounter;