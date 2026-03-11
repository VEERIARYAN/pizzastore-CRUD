function AboutUs(){
  
  const circularImages = [
    "https://images.pexels.com/photos/3943750/pexels-photo-3943750.jpeg?auto=compress&cs=tinysrgb&w=600",
    "https://images.pexels.com/photos/3943745/pexels-photo-3943745.jpeg?auto=compress&cs=tinysrgb&w=600",
    "https://images.pexels.com/photos/4386476/pexels-photo-4386476.jpeg?auto=compress&cs=tinysrgb&w=600",
  ];
  
  const featuretteImages = [
    "https://images.pexels.com/photos/5701734/pexels-photo-5701734.jpeg?auto=compress&cs=tinysrgb&w=600",
    "https://images.pexels.com/photos/4567890/pexels-photo-4567890.jpeg?auto=compress&cs=tinysrgb&w=600",
    "https://images.pexels.com/photos/5648103/pexels-photo-5648103.jpeg?auto=compress&cs=tinysrgb&w=600",
  ];
  
 return(
    <>
   <div className="container col-xxl-8 px-4 py-5">
    <div className="row flex-lg-row-reverse align-items-center g-5 py-5">
      <div className="col-10 col-sm-8 col-lg-6">
        <img src="https://images.pexels.com/photos/5056849/pexels-photo-5056849.jpeg?auto=compress&cs=tinysrgb&w=600"  alt="Bootstrap Themes" width="500" height="600" loading="lazy"/>
      </div>
      <div className="col-lg-6">
        <h1 className="display-5 fw-bold text-body-emphasis lh-1 mb-3">PIZZA MOZZARELLA</h1>
        <p className="lead">Start by ordering any pizza and be prepared to meet the best out of others.to get to know more about us click on the link below. we are always here to provide you servies 24/7</p>
        <div className="d-grid gap-2 d-md-flex justify-content-md-start">
          <button type="button" class="btn btn-primary btn-lg px-4 me-md-2">link</button>
         
        </div>
      </div>
    </div>
  </div>
  <div>
  <div className="container marketing">
  {/* Three columns of text below the carousel */}
  <div className="row">
    {circularImages.map((image, index) => (
      <div className="col-lg-4" key={index}>
        <img 
          className="bd-placeholder-img rounded-circle" 
          width="140" 
          height="140" 
          src={image} 
          alt={`Placeholder ${index + 1}`}
        />
        <h2 className="fw-normal">Heading</h2>
        <p>First establishment in certain areas</p>
        <p><a className="btn btn-secondary" href="#">View details »</a></p>
      </div>
    ))}
  </div>

  {/* START THE FEATURETTES */}
  <hr className="featurette-divider" />

  {featuretteImages.map((image, index) => (
    <div className="row featurette" key={index}>
      <div className={`col-md-7 ${index % 2 === 0 ? '' : 'order-md-2'}`}>
        <h2 className="featurette-heading fw-normal lh-1">
          {index === 0 ? 'First featurette heading.' : index === 1 ? 'Oh yeah, it’s that good.' : 'And lastly, this one.'} 
          <span className="text-body-secondary">
            {index === 0 ? " It’ll blow your mind." : index === 1 ? " See for yourself." : " Checkmate."}
          </span>
        </h2>
        <p className="lead">
          {index === 0 ? 'Some great placeholder content for the first featurette here. Imagine some exciting prose here.' :
          index === 1 ? 'Another featurette? Of course. More placeholder content here to give you an idea of how this layout would work with some actual real-world content in place.' :
          'And yes, this is the last block of representative placeholder content. Again, not really intended to be actually read, simply here to give you a better view of what this would look like with some actual content. Your content.'}
        </p>
      </div>
      <div className={`col-md-5 ${index % 2 === 0 ? '' : 'order-md-1'}`}>
        <img 
          className="bd-placeholder-img bd-placeholder-img-lg featurette-image img-fluid mx-auto" 
          width="500" 
          height="500" 
          src={image} 
          alt={`Featurette ${index + 1}`}
        />
      </div>
    </div>
  ))}

  <hr className="featurette-divider" />
  {/* /END THE FEATURETTES */}
</div>

  </div>
    </>
 )
}

export default AboutUs;