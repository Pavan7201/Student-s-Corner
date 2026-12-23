
import React, { useContext, useState, useEffect } from 'react';
import { store } from './App';
import { Redirect } from 'react-router';
import axios from 'axios';
import API from './config/api';

const Myprofile2 = () => {
    const [token, setToken] = useContext(store);
    const [data, setData] = useState(null);

    useEffect(() => {
        if (!token) return;

        axios.get(`${API}/myprofile`, {
            headers: {
                'x-token': token
            }
        })
        .then(res => setData(res.data))
        .catch(err => {
            console.error(
                'Profile request failed:',
                err.response?.data || err.message
            );
        });
    }, [token]);

    if (!token) {
        return <Redirect to="/login" />;
    }

    return (
        <div>
            {data && (
                <center>
                    <br />
                    <div className="card" style={{ width: '18rem' }}>
                        <img
                            className="card-img-top"
                            alt="Profile"
                        />
                        <div className="card-body">
                            <h5 className="card-title">
                                Welcome: {data.username}
                            </h5>

                            <button
                                className="btn btn-primary"
                                onClick={() => setToken(null)}
                            >
                                Logout
                            </button>
                        </div>
                    </div>
                </center>
            )}
        </div>
    );
};

export default Myprofile2;
