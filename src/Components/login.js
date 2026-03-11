import React from 'react';
import './Login.css'; // Ensure this file exists

function Login() {
  const handleSubmit = (e) => {
    e.preventDefault();
    
  };

  return (
    <div className="d-md-flex half">
      <div
        className="bg"
        style={{
          backgroundImage: "url('https://images.pexels.com/photos/5056857/pexels-photo-5056857.jpeg?auto=compress&cs=tinysrgb&w=600')",
        }}
      ></div>
      <div className="contents">
        <div className="container">
          <div className="row align-items-center justify-content-center">
            <div className="col-md-12">
              <div className="form-block mx-auto">
                <div className="text-center mb-5">
                  <h3 className="text-uppercase">Login to <strong>PizzaMozzarella</strong></h3>
                </div>
                <form onSubmit={handleSubmit}>
                  <div className="form-group first">
                    <label htmlFor="username">Username</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="your-email@gmail.com"
                      id="username"
                      required
                    />
                  </div>
                  <div className="form-group last mb-3">
                    <label htmlFor="password">Password</label>
                    <input
                      type="password"
                      className="form-control"
                      placeholder="Your Password"
                      id="password"
                      required
                    />
                  </div>
                  <div className="d-sm-flex mb-5 align-items-center">
                    <label className="control control--checkbox mb-3 mb-sm-0">
                      <span className="caption">Remember me</span>
                      <input type="checkbox" defaultChecked />
                      <div className="control__indicator"></div>
                    </label>
                    <span className="ml-auto">
                      <a href="#" className="forgot-pass">Forgot Password</a>
                    </span>
                  </div>
                  <input type="submit" value="Log In" className="btn btn-block py-2 btn-primary" />
                  <span className="text-center my-3 d-block">or</span>
                  <div>
                    <a href="#" className="btn btn-block py-2 btn-facebook">
                      <span className="icon-facebook mr-3"></span> Login with Facebook
                    </a>
                    <a href="#" className="btn btn-block py-2 btn-google">
                      <span className="icon-google mr-3"></span> Login with Google
                    </a>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
