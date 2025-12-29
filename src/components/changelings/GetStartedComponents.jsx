import { useState,useEffect } from "react";
import { FirstFeature,SecondFeature, ThirdFeature, FourthFeature } from "./features/features";
import './GetStarted.css';
import { useNavigate } from "react-router-dom";

export const WhatAmI = () => {
      return(
        <>
            <div className="title">  <span>What Am I ?</span></div>
            <div className="manifesto-wrapper">
              <div className="manifesto">
                <div>I help you replace scattered tasks with <span className="highlight">organized workflows</span>.</div>
                <div>Using one <span className="highlight">dashboard</span>, I let you see all projects and contracts in a single place.</div>
                <div>I <span className="highlight">automate</span> repetitive tasks, so your team can focus on what matters.</div>
                <div>You can track progress in <span className="highlight">real time</span> and spot any delays before they become problems.</div>
                <div>Everything is designed to keep your projects <span className="highlight">efficient</span>, <span className="highlight">transparent</span>, and <span className="highlight">under control</span>.</div>
              </div>
              <img src="the mOOOOn.jpg" alt="" />
            </div>
            

        </>
      );
    };
export const Features = () => {
  const contentList = ['first','second','third','fourth'];
  const [currentIndex,setCurrentIndex] = useState(0);
  const contentMap = {
    first:<FirstFeature/>,
    second:<SecondFeature/>,
    third:<ThirdFeature/>,
    fourth:<FourthFeature/>
  };  
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key.toLowerCase() === "a" && currentIndex > 0) {
        setCurrentIndex((prev) => prev - 1);
      }
      if (e.key.toLowerCase() === "d" && currentIndex < contentList.length - 1) {
        setCurrentIndex((prev) => prev + 1);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentIndex]);

  console.log(currentIndex)
  return(
        <>
            <div className="title"><span>What Can I Do</span></div>
              <div className="feature">
                {contentMap[contentList[currentIndex]]}
                <div className="features-btns">
                  <button  disabled={ currentIndex === 0 } onClick={()=>setCurrentIndex(currentIndex-1)} className="btn">A</button>
                  <button disabled={ currentIndex >= contentList.length - 1 } onClick={()=>setCurrentIndex(currentIndex+1)} className="btn">D</button>
                </div>
              </div>

        </>
      );
    };
export const Pricing = () => {
      return(
        <>
            <div className="title"><span>Pricing</span></div>
<div className="tiers">

        {/* Tier 1 */}
        <div className="tier">
          <div className="tier-title"><div className="Price-title">Starter</div> <div className="price">$0/mo</div></div>
          <p>For freelancers just getting started. Lightweight and simple.</p>
          <div className="tier-benefits">
            <div className="benefits">
              <h4>{"//"}Up to 3 Projects</h4>
              <h4>{"//"}Add up to 3 Clients</h4>
              <h4>{"//"}Basic Expense Tracking</h4>
            </div>
            <button className="purchase-button">Activate</button>
          </div>
        </div>

        {/* Tier 2 */}
        <div className="tier">
          <div className="tier-title"><div className="Price-title">Pro</div> <div className="price">$9.99/mo</div></div>
          <p>The sweet spot. Unlimited projects, full control, and powerful tools.</p>
          <div className="tier-benefits">
            <div className="benefits">
              <h4>{"//"}Unlimited Projects</h4>
              <h4>{"//"}Unlimited Clients</h4>
              <h4>{"//"}Deadline Reminders</h4>
              <h4>{"//"}Expense Categories</h4>
              <h4>{"//"}Income vs Expenses Dashboard</h4>
              <h4>{"//"}Export Reports (CSV/PDF)</h4>
            </div>
            <button className="purchase-button">Activate</button>
          </div>
        </div>

        {/* Tier 3 */}
        <div className="tier">
          <div className="tier-title"><div className="Price-title">Unlimited</div> <div className="price">$19.99/mo</div></div>
          <p>For power users and leaders. Advanced analytics and integrations.</p>
          <div className="tier-benefits">
            <div className="benefits">
              <h4>{"//"}Everything in Pro</h4>
              <h4>{"//"}Team View (assign steps)</h4>
              <h4>{"//"}Advanced Analytics & Trends</h4>
              <h4>{"//"}Custom Fields & Tags</h4>
              <h4>{"//"}White-label & Integrations</h4>
            </div>
            <button className="purchase-button">Activate</button>
          </div>
        </div>

      </div>

        </>
      )
    }
export const HowToStart = () => {
  const navigate = useNavigate();
      return(
        <>
          <div className="title"><span>How To Start</span></div>
            <div className="starting-steps">
              <div className="s-step">
                <div className="step-badge">1</div>
                <h3>Sign Up</h3>
                <p>Create your Free account in seconds by Just Clicking the Register Button.</p>
              </div>
              <div className="s-step">
                <div className="step-badge">2</div>
                <h3>Setup</h3>
                <p>Define your goals and workflow,create custom named Projects.</p>
              </div>
              <div className="s-step">
                <div className="step-badge">3</div>
                <h3>Manage</h3>
                <p>Track projects,clients and expanses with no clutter so you always know your next step.</p>
              </div>
              <div className="s-step">
                <div className="step-badge">4</div>
                <h3>Get Paid</h3>
                <p>A Clear Mind is a fast mind, with every step in sight you will have an edge over every other freelancer, Deliver and Get Paid while others still plan.</p>
                <button onClick={()=>navigate('register')}>Get Started</button>
              </div>
            </div>
        </>
      )
    }

