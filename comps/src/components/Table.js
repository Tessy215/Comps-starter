import { Fragment } from "react/jsx-runtime"


function Table({data,config, keyFn}) {

    const renderedHeaders = config.map((column) => {
        // it checks if the column has a header property, if it does it uses that to render the header, otherwise it just renders the label
            if(column.header) {
                return <Fragment key={column.label}>{column.header()}</Fragment>
            }
        return <th key={column.label}>{column.label}</th>
    })

    const renderRows = data.map((rowData) => {
        // it map over each column to create cells
        const renderedCells = config.map((column) => {
            return <td className="p-3" key={column.label}>{column.render(rowData)}</td>
        })
        // it displays each row
        return(
            <tr key={keyFn(rowData)} className="border-b">
                {renderedCells}
            </tr>
        )
    })
    return (
        <table className="table-auto border-spacing-2">
            <thead>
                <tr className="border-b-2">
                    {renderedHeaders}
                </tr>
            </thead>
            <tbody>
                {renderRows}
            </tbody>
        </table>
    )
}

export default Table