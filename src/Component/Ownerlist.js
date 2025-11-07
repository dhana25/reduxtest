import { useEffect } from "react"
import { connect } from "react-redux"
import { Link } from "react-router-dom"
import { fetchOwnerdata, removeUserdata } from "../Redux/Action"

const Ownerlist = (prop) => {

    const handledelete = (id) => {
        if(window.confirm('Do you want to delete?')){
            prop.deleteowner(id)
            prop.loadowner()
        }
    }

    useEffect(() => {
        prop.loadowner()
    }, [])
    return (
        prop.ownerdetail.loading ? <div>Loading...</div> :
            prop.ownerdetail.error ? <div>{prop.ownerdetail.error}</div> :
                <div>
                    <div className="card">
                        <div className="card-header">
                            <h3>Owner List</h3>
                        </div>
                        <div className="card-body">
                            <div className="text-end mb-3">
                                <Link to="/addowner" className="btn btn-info">
                                    Add Owner (+)
                                </Link>
                            </div>
                            <table className="table table-bordered table-striped">
                                <thead className="table-dark">
                                    <tr>
                                        <th>ID</th>
                                        <th>NAME</th>
                                        <th>EMAIL</th>
                                        <th>ROLE</th>
                                        <th>PHONE</th>
                                        <th>ACTION</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {prop.ownerdetail.ownerdata &&
                                        prop.ownerdetail.ownerdata.map(item =>
                                            <tr key={item.id}>
                                                <td>{item.id}</td>
                                                <td>{item.name}</td>
                                                <td>{item.email}</td>
                                                <td>{item.role}</td>
                                                <td>{item.phone}</td>
                                                <td><Link to={'/editowner/'+item.id} className="btn btn-primary">Edit</Link> | <Link className="btn btn-danger" onClick={() => handledelete(item.id)}>Delete</Link></td>
                                            </tr>
                                        )}
                                </tbody>
                            </table>
                        </div>
                        <div className="card-footer">
                            <p><b>CopyRight @2025</b></p>
                        </div>
                    </div>
                </div>
    )
}

const mapstatetoprop = (state) => {
    return {
        ownerdetail: state.owner
    }
}

const mapdispatchtoprop = (dispatch) => {
    return {
        loadowner: () => dispatch(fetchOwnerdata()),
        deleteowner : (id) => dispatch(removeUserdata(id))
    }
}

export default connect(mapstatetoprop, mapdispatchtoprop)(Ownerlist);