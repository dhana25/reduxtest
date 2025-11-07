import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, Link, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { editownerdata, getObjown, getOwnerObj } from "../Redux/Action";

const Editowner = () => {
    const [idd, idchange] = useState(1);
    const [name, namechange] = useState('');
    const [email, emailchange] = useState('');
    const [role, rolechange] = useState('admin');
    const [phone, phonechange] = useState('');
    const dispatch = useDispatch();
    const navig = useNavigate();
    const { id } = useParams();

    const ownerobj = useSelector((state) => state.owner.ownerObj);

    useEffect(() => {
        dispatch(getObjown(id))
    }, [])

    useEffect(() => {
        if (ownerobj) {
            idchange(ownerobj.id)
            namechange(ownerobj.name)
            emailchange(ownerobj.email)
            rolechange(ownerobj.role)
            phonechange(ownerobj.phone)
        }
    }, [ownerobj])

    const handlesubmit = (e) => {
        e.preventDefault();
        const ownerObj = { id,name, email, phone, role }
        dispatch(editownerdata(ownerObj,id))
        toast.success("New Owner Updated!!!")
        navig('/')
        console.log(ownerObj)
    }
    return (
        <div>
            <div className="card">
                <div className="card-header">
                    <h3>Edit Owner list</h3>
                </div>
                <div className="card-body" style={{ textAlign: 'left' }}>
                    <form onSubmit={handlesubmit}>
                        <div className="row">
                            <div className="col-lg-6 offset-lg-3">
                                <div className="form-group">
                                    <label className="form-label">ID:</label>
                                    <input value={idd}  onChange={(e) => idchange(e.target.value)} className="form-control"></input>
                                </div>
                            </div>
                            <div className="col-lg-6 offset-lg-3">
                                <div className="form-group">
                                    <label className="form-label">Name:</label>
                                    <input value={name} onChange={(e) => namechange(e.target.value)} className="form-control"></input>
                                </div>
                            </div>
                            <div className="col-lg-6 offset-lg-3">
                                <div className="form-group">
                                    <label className="form-label">Email:</label>
                                    <input value={email} onChange={(e) => emailchange(e.target.value)} className="form-control"></input>
                                </div>
                            </div>
                            <div className="col-lg-6 offset-lg-3">
                                <div className="form-group">
                                    <label className="form-label">Phone:</label>
                                    <input value={phone} onChange={(e) => phonechange(e.target.value)} className="form-control"></input>
                                </div>
                            </div>
                            <div className="col-lg-6 offset-lg-3">
                                <div className="form-group">
                                    <label className="form-label">Role:</label>
                                    <select className="form-control" value={role} onChange={(e) => rolechange(e.target.value)}>
                                        <option value="admin">Admin</option>
                                        <option value="Staff">Staff</option>
                                    </select>
                                </div>
                            </div>
                            <div className="col-lg-6 offset-lg-3 mt-4">
                                <button className="btn btn-primary" type="submit">Update owner</button> |
                                <Link className="btn btn-danger" to={'/'}>cancel</Link>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default Editowner