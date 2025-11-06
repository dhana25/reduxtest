import { useState } from "react";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { addownerdata } from "../Redux/Action";

const Addowner = () => {

    const [name,namechange] = useState('');
    const [email,emailchange] = useState('');
    const [role,rolechange] = useState('admin');
    const [phone,phonechange] = useState('');
    const dispatch = useDispatch();
    const navig = useNavigate()

    const handlesubmit  = (e) => {
        e.preventDefault();
        const ownerObj = {name,email,phone,role}
        dispatch(addownerdata(ownerObj))
        toast.success("New Owner Added!!!")
        navig('/')
        console.log(ownerObj)
    }
    return (
        <div>
            <div className="card">
                <div className="card-header">
                    <h3>Add Owner list</h3>
                </div>
                <div className="card-body" style={{ textAlign: 'left' }}>
                    <form onSubmit={handlesubmit}>
                        <div className="row">
                            <div className="col-lg-6 offset-lg-3">
                                <div className="form-group">
                                    <label className="form-label">Name:</label>
                                    <input value={name} onChange={(e)=> namechange(e.target.value)} className="form-control"></input>
                                </div>
                            </div>
                            <div className="col-lg-6 offset-lg-3">
                                <div className="form-group">
                                    <label className="form-label">Email:</label>
                                    <input value={email} onChange={(e)=> emailchange(e.target.value)} className="form-control"></input>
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
                                <button className="btn btn-primary" type="submit">Add owner</button> |
                                     <Link className="btn btn-danger" to={'/'}>cancel</Link>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default Addowner;