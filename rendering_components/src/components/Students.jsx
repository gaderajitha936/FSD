import React from "react";

class Student extends React.Component {
    render() {
        const { name, age } = this.props;

        return (
            <div>
                <h2>Student Component</h2>
                <p>Name: {name}</p>
                <p>Age: {age}</p>
            </div>
        );
    }
}

export default Student;