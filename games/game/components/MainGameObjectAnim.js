class MainGameObjectAnim extends Component{
	rotate = 1
	
	fixedUpdate(){
		this.transform.rotation += this.rotate * Time.deltaTime
		if(!Input.keysDown.includes("ArrowRight"))
			this.transform.position.x = 0
		if(!Input.keysDown.includes("ArrowLeft"))
			this.transform.position.x = 0
	}
	update(){
		if(Input.keysDown.includes("ArrowRight"))
			this.transform.position.x = 10
		if(Input.keysDown.includes("ArrowLeft"))
			this.transform.position.x = -10
	}
}