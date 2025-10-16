import { Component } from '@angular/core';
import { UserService } from '../../user-service/user.service';
import { ActivatedRoute, Router } from '@angular/router';
import { map } from 'rxjs';
import { UserstorageService } from 'src/app/component/services/userstorage.service';

@Component({
  selector: 'app-take-test',
  templateUrl: './take-test.component.html',
  styleUrls: ['./take-test.component.css']
})
export class TakeTestComponent {

    question :any[]=[];
    testId :any;
    selectedAnswers : {[key:number]:string} =  {};

    timeRemainning :number =0 ;

    interval : any;
    

   constructor(private userService:UserService , private activatedRoute:ActivatedRoute,private router:Router){
      }

     ngOnInit(){
    this.activatedRoute.paramMap.subscribe(params =>{
        this.testId = +params.get('id');

        this.userService.getTestQuestions(this.testId).subscribe(res=>{
          this.question = res.questions; //questions backend name
          
          console.log(this.question);

          this.timeRemainning = res.testDTO.time ||  0 ;
          this.startTimer();
        }) 
    })

  }

  startTimer(){
    this.interval = setInterval(() => {
      if(this.timeRemainning > 0){
          this.timeRemainning --;
      }else{
        clearInterval(this.interval);
        this.submitAnswers();
      }
    }, 1000);
  }

  getFormattedTime():string {

      const minutes = Math.floor(this.timeRemainning/60);
      const seconds = this.timeRemainning % 60;
      return `${minutes} : ${seconds < 10 ? '0' : ''} ${seconds}`;
  }


  onAnswerChange(questionId :number , selectedOption :string) {

    this.selectedAnswers[questionId]=selectedOption;
    console.log(this.selectedAnswers);

  }

  submitAnswers() {
    alert('submit anwser');
    console.log('submit anwser');
    const answerList = Object.keys(this.selectedAnswers).map(questionId  =>  {
        return {

          questionId: +questionId,
          selectedOption :this.selectedAnswers[questionId]

        }
    });

    // right side Variable is frontend variable,.
    //  assign that to backend variable. and backend variable must be same as at left side varible name.
    const data = {
      testID : this.testId,
      userId : UserstorageService.getUserId(),
      responses:answerList
    }
     console.log(data);
    this.userService.submitTest(data).subscribe(res => {

      console.log(res);
      console.log(data);
      alert('Test Sumbmiited succesfully');
      this.router.navigateByUrl('/user/view-result');

    },error  => {
      alert(error.error);
    })
  }

}
