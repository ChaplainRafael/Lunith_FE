import { useState } from 'react'
import './Features.css'
export const FirstFeature = () => {
  return(
    <>
    <div className="first-feature">
                <div className="feature-title">Eliminate BrainFog :</div>
                <div className="feature-desc">
                  <span className='question'>WHAT IS BRAIN FOG? </span>
                    Brain fog is one of the biggest hidden productivity killers for freelancers.
                     When juggling multiple clients, shifting deadlines, and endless
                      context-switching, the mind becomes overloaded with scattered
                       to-dos and half-finished thoughts. This mental clutter makes
                        it hard to focus deeply, leading to mistakes, slower output,
                         and wasted energy. Freelancers often feel like they’re
                          working more hours but producing less, simply because
                           their brain is running on fumes. Over time, this fog
                            creates stress, procrastination, and burnout, making
                             even simple tasks feel like uphill battles. It’s not
                              about lack of skill or motivation—it’s the constant
                               cognitive overload draining clarity.
                </div>
                <div className="feature-effect">
                  My-Effect: I Help Organize Your MIND, So You Will Not hit The BrainFog Wall. Keep going to Learn More.
                </div>
    </div>
    </>
  )
}

export const SecondFeature = () => {
  return(
    <>
    <div className="second-feature">
                <div className="feature-title">One step at a time</div>
                <div className="feature-desc">
                  <span className='acclaim'>Untangle The Web</span> — Big projects feel overwhelming until you break them into clear, 
                    digestible steps. By turning large goals into daily wins, you avoid the stress of 
                    context-switching and always know exactly what to tackle next. As Shown Below you can create Your very Own Steps for each projects and
                     Teach your brain the consistency and joy of having a proper schedule.
                  </div>
                <div className="feature-example">
                  idk yet this will be a gif maybe
                </div>
                <div className="feature-effect">
                  My-Effect: Together, We Will Turn Massive Projects Into Daily Dopamine Hits and Finally Profit.
                </div>
    </div>        
    </>
  )
}

export const ThirdFeature = () => {
      const [button, setButton] = useState("when");

    const contentMap = {
      when: (
        <>
          <div className="feature-desc">
            <div className="acclaim">{"//Master The Clock"}<span className="typing-cursor">_</span></div> — Deadlines stop being a source of panic when they’re tracked in one place. 
            By giving every project a clear timeline, you see what’s urgent and what can wait. 
            This builds trust with clients, reduces last-minute stress, and helps you hit milestones 
            without scrambling at the finish line. You stay in control of your schedule, instead of 
            your schedule controlling you.
          </div>
          <div className="feature-example">
            <img src="https://media0.giphy.com/media/v1.Y2lkPTc5MGI3NjExZXphMzVpemdicThvOHZ6am5tdWFlMW5obDAyY3NodjkxN2d0OWx4byZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/RKAVHz3dIHKmXHnlDG/giphy.gif" alt="example gif" />
          </div>
        </>
      ),
      who: (
        <>
          <div className="feature-desc">
            <div className="acclaim">{"//Own Your Relationships"}<span className="typing-cursor">_</span></div> — Juggling multiple clients usually means scattered chats, 
            lost emails, and forgotten details. With everything connected directly to the right project, 
            you never lose track of who needs what. This makes you look professional, keeps 
            communication sharp, and turns clients into repeat customers who know you deliver 
            without confusion.
          </div>
          <div className="feature-example">
            {/* 👇 replace with gif later */}
            idk yet this will be a gif maybe
          </div>
        </>
      ),
      "how much": (
        <>
          <div className="feature-desc">
            <div className="acclaim">{"//Money In Focus"}<span className="typing-cursor">_</span></div> — Freelancers often underestimate or forget what they’re actually earning 
            per project. By tying payment amounts directly to each job, you can see the value of 
            your time and effort in real numbers. No more guessing, no more undercharging — 
            just clear insight into where your income comes from, and how to grow it.
          </div>
        </>
      ),
    };

    return (
      <div className="third-feature">
        <div className="third-feature-btns">
          <button onClick={() => setButton("when")} className="third-f-btn">
            When
          </button>
          <button onClick={() => setButton("who")} className="third-f-btn">
            Who
          </button>
          <button onClick={() => setButton("how much")} className="third-f-btn">
            How Much
          </button>
        </div>

        {/* 🔥 Dynamic content */}
        {contentMap[button]}

        <div className="feature-effect">
          My-Effect: Together, We Will Turn Massive Projects Into Daily Dopamine Hits and Finally Profit.
        </div>
      </div>
    );
}

export const FourthFeature = () => {
  return(
    <>
    <div className="fourth-feature">
                <div className="feature-title">Built-in Expense Tracker:</div>
                <div className="feature-desc">
                  <span className='acclaim'>Track Your Spending</span> — Unlike standard bank accounts, this tracker lets you categorize every expense the way you want. 
                  Create custom lists for <span className='highlight'>housing</span>, <span className='highlight'>food</span>, <span className='highlight'>pets</span>, <span className='highlight'>savings</span>, or any category you need. 
                  Input your own amounts, see where your money goes, and get a clear picture of your cash flow without relying on rigid bank rules.
                </div>
                <div className="feature-example">
                  <img src="https://media0.giphy.com/media/v1.Y2lkPTc5MGI3NjExZXphMzVpemdicThvOHZ6am5tdWFlMW5obDAyY3NodjkxN2d0OWx4byZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/RKAVHz3dIHKmXHnlDG/giphy.gif" alt="example gif" />
                  <img src="https://media0.giphy.com/media/v1.Y2lkPTc5MGI3NjExZXphMzVpemdicThvOHZ6am5tdWFlMW5obDAyY3NodjkxN2d0OWx4byZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/RKAVHz3dIHKmXHnlDG/giphy.gif" alt="example gif" />
                </div>
              <div className="feature-effect">
                  Feature-Effect: Gives you full control and insight over your spending, so nothing slips through the cracks.
              </div>
    </div>    
    </>
  )
}
